/**
 * E-Commerce Analytics Data Module
 * 
 * This module manages the data layer for the analytics dashboard.
 * It provides filtering logic to generate dynamic metrics based on
 * user-selected filters.
 * 
 * Architecture:
 * - Imports base dataset from separate dataset file
 * - Filter multipliers define how different filter combinations affect metrics
 * - getFilteredMetrics() applies filters and calculates derived metrics
 */

import { getBaseDataset } from './dataset.js';

/**
 * Filter Multipliers Configuration
 * 
 * Defines how each filter option affects the base metrics.
 * Multipliers are based on industry-standard conversion patterns:
 * - Date range affects volume (more days = more data)
 * - Device type affects conversion rates (desktop > mobile)
 * - Traffic source affects quality (email > organic > paid)
 * - Product category affects revenue per transaction
 */
const filterMultipliers = {
  dateRange: {
    '7': 0.25,   // Last 7 days - 25% of base volume
    '30': 1.0,   // Last 30 days - 100% of base (default)
    '90': 2.5    // Last 90 days - 250% of base volume
  },
  deviceType: {
    'all': 1.0,
    'mobile': 0.65,   // Mobile users typically have lower conversion rates
    'desktop': 1.35,  // Desktop users have higher conversion rates
    'tablet': 0.85
  },
  trafficSource: {
    'all': 1.0,
    'organic': 1.2,   // Organic search performs better (intent-driven)
    'paid': 1.1,      // Paid ads perform well (targeted)
    'social': 0.8,    // Social media has lower conversion (browsing behavior)
    'email': 1.4,     // Email marketing has best conversion (engaged audience)
    'direct': 0.9
  },
  productCategory: {
    'all': 1.0,
    'electronics': 1.3,  // Electronics have higher average order value
    'clothing': 0.9,
    'home': 1.1,
    'books': 0.7        // Books have lower average order value
  }
};

/**
 * Generate Filtered Metrics
 * 
 * Applies filter multipliers to base data and calculates all derived metrics.
 * This function is the core of the filtering system, transforming base data
 * based on user selections.
 * 
 * @param {Object} filters - Filter configuration object
 * @param {string} filters.dateRange - Date range filter ('7', '30', '90')
 * @param {string} filters.deviceType - Device type filter ('all', 'mobile', 'desktop', 'tablet')
 * @param {string} filters.trafficSource - Traffic source filter ('all', 'organic', 'paid', etc.)
 * @param {string} filters.productCategory - Product category filter ('all', 'electronics', etc.)
 * @returns {Object} Complete metrics object with all calculated values
 */
export const getFilteredMetrics = (filters = {}) => {
  // Get base dataset (from API or static fallback)
  const baseDataset = getBaseDataset();

  // Extract filter values with defaults
  const {
    dateRange = '30',
    deviceType = 'all',
    trafficSource = 'all',
    productCategory = 'all'
  } = filters;

  // Retrieve multipliers for each filter dimension
  const dateMultiplier = filterMultipliers.dateRange[dateRange] || 1.0;
  const deviceMultiplier = filterMultipliers.deviceType[deviceType] || 1.0;
  const sourceMultiplier = filterMultipliers.trafficSource[trafficSource] || 1.0;
  const categoryMultiplier = filterMultipliers.productCategory[productCategory] || 1.0;

  // Calculate base multiplier using geometric mean for balanced scaling
  // This prevents extreme values when multiple filters are applied
  const baseMultiplier = (dateMultiplier * deviceMultiplier * sourceMultiplier * categoryMultiplier) ** 0.5;

  // Apply multipliers to funnel metrics
  // Visitors are affected by date range and device type (volume factors)
  const visitors = Math.round(baseDataset.visitors * dateMultiplier * deviceMultiplier);
  
  // Funnel stages use base multiplier (quality factors)
  const cart = Math.round(baseDataset.cart * baseMultiplier);
  const checkout = Math.round(baseDataset.checkout * baseMultiplier);
  const purchase = Math.round(baseDataset.purchase * baseMultiplier);
  
  // Revenue is affected by both base multiplier and category (value factor)
  const revenue = Math.round(baseDataset.revenue * baseMultiplier * categoryMultiplier);

  // Adjust channel distribution based on traffic source filter
  let channels = { ...baseDataset.channels };
  if (trafficSource !== 'all') {
    const sourceMap = {
      'organic': 'Organic Search',
      'paid': 'Paid Ads',
      'social': 'Social Media',
      'email': 'Email Marketing',
      'direct': 'Direct'
    };
    const selectedSource = sourceMap[trafficSource];
    
    if (selectedSource) {
      // Redistribute channel percentages when a specific source is selected
      // Selected source gets higher percentage, others are reduced proportionally
      channels = {};
      Object.keys(baseDataset.channels).forEach(key => {
        if (key === selectedSource) {
          channels[key] = Math.min(70, baseDataset.channels[key] * 1.5);
        } else {
          channels[key] = Math.max(5, baseDataset.channels[key] * 0.5);
        }
      });
      
      // Normalize percentages to sum to 100%
      const newTotal = Object.values(channels).reduce((a, b) => a + b, 0);
      Object.keys(channels).forEach(key => {
        channels[key] = Math.round((channels[key] / newTotal) * 100);
      });
    }
  }

  // Adjust time-series data based on filters
  // Conversion rate is affected by traffic source and device type
  const conversionRateMultiplier = sourceMultiplier * deviceMultiplier;
  const conversionRate = baseDataset.conversionRate.map(rate => 
    parseFloat((rate * conversionRateMultiplier).toFixed(1))
  );

  // Abandoned carts are primarily affected by device type
  // Mobile users tend to abandon carts more frequently
  const abandonedCartsMultiplier = deviceMultiplier;
  const abandonedCarts = baseDataset.abandonedCarts.map(carts => 
    Math.round(carts * abandonedCartsMultiplier)
  );

  // Calculate derived metrics
  const overallConversionRate = ((purchase / visitors) * 100).toFixed(2);
  const abandonedCartRate = (((cart - purchase) / cart) * 100).toFixed(2);

  // Calculate drop-off rates between funnel stages
  const visitorsToCartDropOff = (((visitors - cart) / visitors) * 100).toFixed(2);
  const cartToCheckoutDropOff = (((cart - checkout) / cart) * 100).toFixed(2);
  const checkoutToPurchaseDropOff = (((checkout - purchase) / checkout) * 100).toFixed(2);

  return {
    visitors,
    cart,
    checkout,
    purchase,
    revenue,
    channels,
    conversionRate,
    abandonedCarts,
    dates: baseDataset.dates,
    overallConversionRate: parseFloat(overallConversionRate),
    abandonedCartRate: parseFloat(abandonedCartRate),
    visitorsToCartDropOff,
    cartToCheckoutDropOff,
    checkoutToPurchaseDropOff
  };
};

// Export default metrics function for backward compatibility
export const getMetrics = () => getFilteredMetrics();

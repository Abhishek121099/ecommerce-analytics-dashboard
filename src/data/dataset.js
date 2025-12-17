/**
 * E-Commerce Analytics Dataset
 * 
 * This module provides the base dataset for the analytics dashboard.
 * It can use either static data or fetch from the API.
 * 
 * For production use, consider fetching from API using apiService.js
 */

// Dynamic import for API service (optional)
let fetchAnalyticsData = null;

/**
 * Base Dataset
 * 
 * This can be either:
 * 1. Static data (for development/offline use)
 * 2. API-fetched data (for production)
 * 
 * Currently configured to use API data with fallback to static data
 * Initialize with static data immediately so site is always visible
 */
const getStaticDataset = () => {
  return {
    visitors: 12000,
    cart: 4500,
    checkout: 2800,
    purchase: 1900,
    revenue: 245000,
    channels: {
      "Organic Search": 35,
      "Paid Ads": 30,
      "Social Media": 20,
      "Email Marketing": 10,
      "Direct": 5
    },
    conversionRate: [2.1, 2.4, 2.8, 3.0, 2.9, 3.2, 2.7],
    abandonedCarts: [300, 420, 380, 510, 460, 490, 440],
    dates: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  };
};

// Initialize with static data immediately so site is always visible
let baseDataset = getStaticDataset();
let isLoading = false;
let loadPromise = null;

/**
 * Initialize dataset from API (optional, non-blocking)
 * Updates the dataset with API data if available
 * @returns {Promise<Object>} Base dataset
 */
export const initializeDataset = async () => {
  // If already loading, return the existing promise
  if (isLoading && loadPromise) {
    return loadPromise;
  }

  // If dataset is already loaded from API, return it
  // We check if it's the static dataset by checking a flag or comparing structure
  // For now, always try to refresh from API in background
  
  isLoading = true;
  
  // Dynamically import API service if not already loaded
  if (!fetchAnalyticsData) {
    loadPromise = import('./apiService.js')
      .then(module => {
        fetchAnalyticsData = module.fetchAnalyticsData;
        return fetchAnalyticsData();
      })
      .then(data => {
        if (data && data.visitors) {
          baseDataset = data;
        }
        isLoading = false;
        return baseDataset;
      })
      .catch(error => {
        console.warn('API data not available, using static data:', error.message);
        isLoading = false;
        return baseDataset;
      });
  } else {
    loadPromise = fetchAnalyticsData()
      .then(data => {
        if (data && data.visitors) {
          baseDataset = data;
        }
        isLoading = false;
        return baseDataset;
      })
      .catch(error => {
        console.warn('API data not available, using static data:', error.message);
        isLoading = false;
        return baseDataset;
      });
  }

  return loadPromise;
};


/**
 * Get base dataset (synchronous access)
 * Always returns dataset (static initially, API data after load)
 * @returns {Object} Base dataset
 */
export const getBaseDataset = () => {
  // baseDataset is always initialized with static data
  return baseDataset;
};

/**
 * Refresh dataset from API
 * @returns {Promise<Object>} Updated dataset
 */
export const refreshDataset = async () => {
  baseDataset = null;
  return initializeDataset();
};

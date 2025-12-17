/**
 * API Service Module
 * 
 * Handles all API calls to the Platzi Fake Store API.
 * Provides functions to fetch products, categories, and users,
 * and transforms the data for use in the analytics dashboard.
 * 
 * API Base URL: https://api.escuelajs.co/api/v1/
 */

const API_BASE_URL = 'https://api.escuelajs.co/api/v1';

/**
 * Fetch products from the API
 * @param {number} limit - Maximum number of products to fetch
 * @returns {Promise<Array>} Array of product objects
 */
export const fetchProducts = async (limit = 50) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products?limit=${limit}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('Error fetching products:', error.message);
    // Return empty array instead of throwing
    return [];
  }
};

/**
 * Fetch categories from the API
 * @returns {Promise<Array>} Array of category objects
 */
export const fetchCategories = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/categories`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('Error fetching categories:', error.message);
    // Return empty array instead of throwing
    return [];
  }
};

/**
 * Fetch users from the API
 * @param {number} limit - Maximum number of users to fetch
 * @returns {Promise<Array>} Array of user objects
 */
export const fetchUsers = async (limit = 20) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users?limit=${limit}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('Error fetching users:', error.message);
    // Return empty array instead of throwing
    return [];
  }
};

/**
 * Transform API data into analytics metrics
 * 
 * This function simulates e-commerce analytics by:
 * - Calculating funnel metrics from product and user data
 * - Generating revenue based on product prices
 * - Creating channel distribution based on categories
 * - Generating time-series data for trends
 * 
 * @param {Array} products - Array of product objects from API
 * @param {Array} categories - Array of category objects from API
 * @param {Array} users - Array of user objects from API
 * @returns {Object} Transformed analytics dataset
 */
export const transformApiDataToMetrics = (products, categories, users) => {
  // Validate input data
  if (!products || !Array.isArray(products) || products.length === 0) {
    throw new Error('Invalid products data');
  }
  if (!categories || !Array.isArray(categories) || categories.length === 0) {
    throw new Error('Invalid categories data');
  }
  if (!users || !Array.isArray(users) || users.length === 0) {
    throw new Error('Invalid users data');
  }

  // Calculate base metrics from API data
  const totalProducts = products.length;
  const totalUsers = users.length;
  const totalCategories = categories.length;

  // Simulate funnel metrics based on product and user data
  // These ratios are based on typical e-commerce conversion patterns
  const visitors = Math.max(1000, totalUsers * 100); // Scale users to visitors
  const cart = Math.round(visitors * 0.375); // 37.5% add to cart
  const checkout = Math.round(cart * 0.622); // 62.2% proceed to checkout
  const purchase = Math.round(checkout * 0.679); // 67.9% complete purchase

  // Calculate revenue from product prices
  const averagePrice = totalProducts > 0 
    ? products.reduce((sum, product) => sum + product.price, 0) / totalProducts 
    : 100; // Fallback average price
  const revenue = Math.round(purchase * averagePrice * 1.5); // Average order value

  // Map categories to traffic channels
  const channelMap = {
    'Electronics': 'Organic Search',
    'Clothes': 'Paid Ads',
    'Furniture': 'Social Media',
    'Shoes': 'Email Marketing',
    'Others': 'Direct'
  };

  // Distribute revenue across channels based on categories
  const channels = {};
  categories.forEach((category, index) => {
    const channelName = channelMap[category.name] || 'Direct';
    const categoryProducts = products.filter(p => p.category.id === category.id);
    const categoryRevenue = categoryProducts.reduce((sum, p) => sum + p.price, 0);
    const percentage = Math.round((categoryRevenue / (revenue / 1.5)) * 100);
    
    if (channels[channelName]) {
      channels[channelName] += percentage;
    } else {
      channels[channelName] = percentage;
    }
  });

  // Normalize channel percentages to sum to 100
  const totalChannelPercent = Object.values(channels).reduce((a, b) => a + b, 0);
  if (totalChannelPercent > 0) {
    Object.keys(channels).forEach(key => {
      channels[key] = Math.round((channels[key] / totalChannelPercent) * 100);
    });
  } else {
    // Fallback if no channels calculated
    channels = {
      "Organic Search": 35,
      "Paid Ads": 30,
      "Social Media": 20,
      "Email Marketing": 10,
      "Direct": 5
    };
  }

  // Generate time-series data (7 days)
  const baseConversionRate = ((purchase / visitors) * 100);
  const conversionRate = Array.from({ length: 7 }, (_, i) => {
    const variation = (Math.random() - 0.5) * 0.4; // ±0.2% variation
    return parseFloat((baseConversionRate + variation).toFixed(1));
  });

  const baseAbandonedCarts = Math.round((cart - purchase) / 7);
  const abandonedCarts = Array.from({ length: 7 }, (_, i) => {
    const variation = Math.round((Math.random() - 0.5) * 100);
    return Math.max(0, baseAbandonedCarts + variation);
  });

  return {
    visitors,
    cart,
    checkout,
    purchase,
    revenue,
    channels,
    conversionRate,
    abandonedCarts,
    dates: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  };
};

/**
 * Fetch and transform all API data into analytics dataset
 * @returns {Promise<Object>} Complete analytics dataset
 */
export const fetchAnalyticsData = async () => {
  try {
    // Fetch all data in parallel for better performance
    const [products, categories, users] = await Promise.all([
      fetchProducts(50),
      fetchCategories(),
      fetchUsers(20)
    ]);

    // Validate we have data before transforming
    if (!products || products.length === 0 || 
        !categories || categories.length === 0 || 
        !users || users.length === 0) {
      console.warn('Incomplete API data, using fallback');
      return getFallbackData();
    }

    // Transform API data to analytics format
    const analyticsData = transformApiDataToMetrics(products, categories, users);
    
    return analyticsData;
  } catch (error) {
    console.warn('Error fetching analytics data:', error.message);
    // Return fallback data if API fails
    return getFallbackData();
  }
};

/**
 * Fallback dataset if API fails
 * @returns {Object} Default analytics dataset
 */
const getFallbackData = () => {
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


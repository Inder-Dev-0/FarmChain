/**
 * Mock data and utility functions for FarmChain application simulation
 * Provides structured mock data for buyer and farmer dashboards
 * Includes API simulation and status utilities for development and testing
 */

/**
 * Mock metrics data for buyer dashboard
 * @type {Object}
 * @property {number} totalOrders - Total number of orders placed
 * @property {number} pendingShipments - Number of shipments awaiting delivery
 * @property {string} totalSpend - Formatted total expenditure
 * @property {number} activeSuppliers - Number of active suppliers
 */
export const mockBuyerMetrics = {
  totalOrders: 42,
  pendingShipments: 8,
  totalSpend: '₹1,24,567',
  activeSuppliers: 15
}

/**
 * Mock recent orders data for buyer dashboard
 * @type {Array<Object>}
 * @property {string} id - Unique order identifier
 * @property {string} crop - Type of crop (Wheat, Rice, Maize)
 * @property {string} quantity - Formatted quantity with unit
 * @property {string} date - Order date in YYYY-MM-DD format
 * @property {string} supplier - Supplier name
 * @property {string} status - Order status (Delivered, In Transit, Processing)
 * @property {string} price - Formatted price in INR
 */
export const mockRecentOrders = [
  {
    id: '001',
    crop: 'Wheat',
    quantity: '500 kg',
    date: '2025-09-10',
    supplier: 'Rajesh Kumar',
    status: 'Delivered',
    price: '₹25,000'
  },
  {
    id: '002',
    crop: 'Rice',
    quantity: '300 kg',
    date: '2025-09-09',
    supplier: 'Sunita Devi',
    status: 'In Transit',
    price: '₹18,000'
  },
  {
    id: '003',
    crop: 'Maize',
    quantity: '400 kg',
    date: '2025-09-08',
    supplier: 'Ramesh Yadav',
    status: 'Processing',
    price: '₹20,000'
  }
]

/**
 * Mock farmer profile data for farmer dashboard
 * @type {Object}
 * @property {string} name - Farmer's full name
 * @property {string} location - Farmer's location/region
 * @property {string} balance - Formatted account balance in INR
 */
export const mockFarmerProfile = {
  name: 'Rajesh Kumar',
  location: 'Punjab',
  balance: '₹1,45,000'
}

/**
 * Mock farmer orders data for farmer dashboard
 * @type {Array<Object>}
 * @property {string} id - Unique order identifier with 'F' prefix
 * @property {string} crop - Type of crop (Wheat, Rice, Maize)
 * @property {string} quantity - Formatted quantity with unit
 * @property {string} status - Order status (Completed, Pending Grading, Awaiting Payment)
 * @property {string} price - Formatted price in INR
 */
export const mockFarmerOrders = [
  {
    id: 'F001',
    crop: 'Wheat',
    quantity: '500 kg',
    status: 'Completed',
    price: '₹25,000'
  },
  {
    id: 'F002',
    crop: 'Rice',
    quantity: '300 kg',
    status: 'Pending Grading',
    price: '₹18,000'
  },
  {
    id: 'F003',
    crop: 'Maize',
    quantity: '400 kg',
    status: 'Awaiting Payment',
    price: '₹20,000'
  }
]

/**
 * Mock market prices data for current crop prices and trends
 * @type {Object}
 * @property {Object} wheat - Wheat price data
 * @property {number} wheat.current - Current price per quintal
 * @property {string} wheat.trend - Price trend (up, stable, down)
 * @property {string} wheat.change - Price change from previous day
 * @property {Object} rice - Rice price data
 * @property {number} rice.current - Current price per quintal
 * @property {string} rice.trend - Price trend (up, stable, down)
 * @property {string} rice.change - Price change from previous day
 * @property {Object} maize - Maize price data
 * @property {number} maize.current - Current price per quintal
 * @property {string} maize.trend - Price trend (up, stable, down)
 * @property {string} maize.change - Price change from previous day
 */
export const mockMarketPrices = {
  wheat: { current: 2450, trend: 'up', change: '+120' },
  rice: { current: 1850, trend: 'stable', change: '0' },
  maize: { current: 1650, trend: 'down', change: '-50' }
}

/**
 * Mock next action recommendation for farmer dashboard
 * @type {Object}
 * @property {string} action - Recommended action title
 * @property {string} description - Detailed action description
 * @property {string} buttonText - Button text for the action
 */
export const mockNextAction = {
  action: 'Schedule Crop Grading',
  description: 'Your wheat harvest is ready for quality assessment',
  buttonText: 'Schedule Now'
}

/**
 * Mock AI response for price analysis and recommendations
 * @type {Object}
 * @property {number} farmchainPrice - FarmChain offered price per quintal
 * @property {number} localMandiPrice - Local mandi price per quintal
 * @property {string} recommendation - AI recommendation text
 * @property {number} confidence - Confidence percentage of the recommendation
 */
export const mockAIResponse = {
  farmchainPrice: 2450,
  localMandiPrice: 2330,
  recommendation: 'Accept this offer for best returns. Market trend is positive.',
  confidence: 95
}

/**
 * Returns appropriate emoji icon based on order status
 * @param {string} status - Order status string
 * @returns {string} Emoji icon representing the status
 */
export const getStatusIcon = (status) => {
  switch (status) {
    case 'Delivered': return '✅'
    case 'In Transit': return '🚚'
    case 'Processing': return '⏳'
    case 'Completed': return '✅'
    case 'Pending Grading': return '📋'
    case 'Awaiting Payment': return '💰'
    default: return '📦'
  }
}

/**
 * Returns Tailwind CSS classes for status badges based on order status
 * @param {string} status - Order status string
 * @returns {string} Tailwind CSS classes for styling
 */
export const getStatusColor = (status) => {
  switch (status) {
    case 'Delivered': return 'bg-green-100 text-green-800 border-green-200'
    case 'In Transit': return 'bg-blue-100 text-blue-800 border-blue-200'
    case 'Processing': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    case 'Completed': return 'bg-green-100 text-green-800 border-green-200'
    case 'Pending Grading': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    case 'Awaiting Payment': return 'bg-blue-100 text-blue-800 border-blue-200'
    default: return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}

/**
 * Simulates API call with configurable delay for development and testing
 * @param {any} data - Data to be returned after delay
 * @param {number} [delay=1000] - Delay in milliseconds (default: 1000ms)
 * @returns {Promise<any>} Promise that resolves with provided data after delay
 */
/**
 * Mock user profile data with comprehensive details for profile management
 * @type {Object}
 * @property {string} name - User's full name
 * @property {string} email - User's email address
 * @property {string} phone - User's phone number
 * @property {string} avatar - URL or path to user's avatar image
 * @property {string} location - User's location/region
 * @property {string} address - Full address
 * @property {string} language - Preferred language (en/hi)
 * @property {string} theme - Preferred theme (light/dark/system)
 * @property {boolean} notifications - Notification preferences enabled
 * @property {string} joinDate - Account creation date
 * @property {string} userType - Type of user (buyer/farmer)
 * @property {number} rating - User rating out of 5
 * @property {number} completedTransactions - Number of completed transactions
 */
export const mockUserProfile = {
  name: 'Rajesh Kumar',
  email: 'rajesh.kumar@example.com',
  phone: '+91 9876543210',
  avatar: '/images/avatars/default-avatar.png',
  location: 'Punjab',
  address: '123 Farm Street, Agricultural Zone, Punjab 141001',
  language: 'en',
  theme: 'light',
  notifications: true,
  joinDate: '2024-01-15',
  userType: 'farmer',
  rating: 4.8,
  completedTransactions: 42
}

/**
 * Simulates profile update API call
 * @param {Object} updatedData - Updated profile data
 * @param {number} [delay=1000] - Delay in milliseconds
 * @returns {Promise<Object>} Promise that resolves with updated profile
 */
export const simulateProfileUpdate = (updatedData, delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate updating the profile with new data
      const updatedProfile = { ...mockUserProfile, ...updatedData }
      resolve(updatedProfile)
    }, delay)
  })
}

/**
 * Simulates avatar upload API call
 * @param {File} file - Avatar image file
 * @param {number} [delay=1500] - Delay in milliseconds
 * @returns {Promise<string>} Promise that resolves with avatar URL
 */
export const simulateAvatarUpload = (file, delay = 1500) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate successful upload and return a mock URL
      resolve('/images/avatars/uploaded-avatar.png')
    }, delay)
  })
}

/**
 * Mock settings data for user preferences
 * @type {Object}
 * @property {string} theme - Theme preference (light/dark/system)
 * @property {string} language - Language preference (en/hi)
 * @property {boolean} notifications - Enable notifications
 * @property {boolean} emailUpdates - Enable email updates
 * @property {boolean} smsAlerts - Enable SMS alerts
 * @property {string} currency - Preferred currency (INR/USD/EUR)
 * @property {number} itemsPerPage - Number of items per page in lists
 * @property {boolean} autoSave - Auto-save forms
 * @property {boolean} locationServices - Enable location services
 */
export const mockSettings = {
  theme: 'light',
  language: 'en',
  notifications: true,
  emailUpdates: true,
  smsAlerts: false,
  currency: 'INR',
  itemsPerPage: 10,
  autoSave: true,
  locationServices: true
}

/**
 * Simulates settings update API call
 * @param {Object} updatedSettings - Updated settings data
 * @param {number} [delay=1000] - Delay in milliseconds
 * @returns {Promise<Object>} Promise that resolves with updated settings
 */
export const simulateSettingsUpdate = (updatedSettings, delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate updating the settings with new data
      const updated = { ...mockSettings, ...updatedSettings }
      resolve(updated)
    }, delay)
  })
}

export const simulateApiCall = (data, delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay)
  })
}
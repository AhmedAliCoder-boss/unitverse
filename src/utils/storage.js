// Secure storage utilities with sanitization

const STORAGE_PREFIX = 'unitverse_';
const MAX_STORAGE_SIZE = 5 * 1024 * 1024; // 5MB

/**
 * Sanitize data before storing to prevent XSS
 */
const sanitizeData = (data) => {
  if (typeof data === 'string') {
    // Remove potentially dangerous HTML/JS
    return data
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  }
  
  if (typeof data === 'object' && data !== null) {
    const sanitized = {};
    for (const key in data) {
      sanitized[key] = sanitizeData(data[key]);
    }
    return sanitized;
  }
  
  return data;
};

/**
 * Deserialize data safely
 */
const deserializeData = (data) => {
  try {
    if (typeof data === 'string') {
      // Basic HTML entity decoding
      return data
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#x27;/g, "'")
        .replace(/&#x2F;/g, '/');
    }
    
    if (Array.isArray(data)) {
      return data.map(item => deserializeData(item));
    }
    
    if (typeof data === 'object' && data !== null) {
      const deserialized = {};
      for (const key in data) {
        deserialized[key] = deserializeData(data[key]);
      }
      return deserialized;
    }
    
    return data;
  } catch (error) {
    console.error('Error deserializing data:', error);
    return null;
  }
};

/**
 * Check if localStorage is available
 */
const isStorageAvailable = () => {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
};

/**
 * Get item from secure storage
 */
export const getSecureItem = (key) => {
  if (!isStorageAvailable()) return null;
  
  try {
    const fullKey = STORAGE_PREFIX + key;
    const item = localStorage.getItem(fullKey);
    
    if (!item) return null;
    
    const parsed = JSON.parse(item);
    return deserializeData(parsed);
  } catch (error) {
    console.error('Error getting item from secure storage:', error);
    return null;
  }
};

/**
 * Set item in secure storage
 */
export const setSecureItem = (key, value) => {
  if (!isStorageAvailable()) return false;
  
  try {
    const fullKey = STORAGE_PREFIX + key;
    const sanitized = sanitizeData(value);
    const serialized = JSON.stringify(sanitized);
    
    // Check storage size
    const size = new Blob([serialized]).size;
    if (size > MAX_STORAGE_SIZE) {
      console.error('Storage size exceeds limit');
      return false;
    }
    
    localStorage.setItem(fullKey, serialized);
    return true;
  } catch (error) {
    console.error('Error setting item in secure storage:', error);
    return false;
  }
};

/**
 * Remove item from secure storage
 */
export const removeSecureItem = (key) => {
  if (!isStorageAvailable()) return false;
  
  try {
    const fullKey = STORAGE_PREFIX + key;
    localStorage.removeItem(fullKey);
    return true;
  } catch (error) {
    console.error('Error removing item from secure storage:', error);
    return false;
  }
};

/**
 * Clear all secure storage items
 */
export const clearSecureStorage = () => {
  if (!isStorageAvailable()) return false;
  
  try {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(STORAGE_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
    return true;
  } catch (error) {
    console.error('Error clearing secure storage:', error);
    return false;
  }
};

/**
 * Get storage usage
 */
export const getStorageUsage = () => {
  if (!isStorageAvailable()) return { used: 0, total: MAX_STORAGE_SIZE, percentage: 0 };
  
  try {
    let total = 0;
    const keys = Object.keys(localStorage);
    
    keys.forEach(key => {
      if (key.startsWith(STORAGE_PREFIX)) {
        total += localStorage.getItem(key).length * 2; // UTF-16 uses 2 bytes per char
      }
    });
    
    return {
      used: total,
      total: MAX_STORAGE_SIZE,
      percentage: (total / MAX_STORAGE_SIZE) * 100
    };
  } catch (error) {
    console.error('Error calculating storage usage:', error);
    return { used: 0, total: MAX_STORAGE_SIZE, percentage: 0 };
  }
};

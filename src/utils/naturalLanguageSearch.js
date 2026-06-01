import { unitCategories } from './conversionUtils';

// Common unit name mappings in different languages (for common abbreviations and variations)
const unitNameMappings = {
  // English
  'meter': 'm',
  'meters': 'm',
  'metre': 'm',
  'metres': 'm',
  'foot': 'ft',
  'feet': 'ft',
  'inch': 'in',
  'inches': 'in',
  'kilometer': 'km',
  'kilometers': 'km',
  'centimeter': 'cm',
  'centimeters': 'cm',
  'millimeter': 'mm',
  'millimeters': 'mm',
  'mile': 'mi',
  'miles': 'mi',
  'yard': 'yd',
  'yards': 'yd',
  
  // Hindi/Urdu
  'guz': 'guz',
  'gaz': 'guz',
  'gaj': 'guz',
  
  // Weight
  'kilogram': 'kg',
  'kilograms': 'kg',
  'gram': 'g',
  'grams': 'g',
  'pound': 'lb',
  'pounds': 'lb',
  'ounce': 'oz',
  'ounces': 'oz',
  'ton': 'ton',
  'tons': 'ton',
  
  // Temperature
  'celsius': 'celsius',
  'fahrenheit': 'fahrenheit',
  'kelvin': 'kelvin',
  
  // Volume
  'liter': 'l',
  'liters': 'l',
  'litre': 'l',
  'litres': 'l',
  'milliliter': 'ml',
  'milliliters': 'ml',
  'gallon': 'gallon',
  'gallons': 'gallon',
  'quart': 'quart',
  'quarts': 'quart',
  'pint': 'pint',
  'pints': 'pint',
  'cup': 'cup',
  'cups': 'cup',
  
  // Time
  'second': 'second',
  'seconds': 'second',
  'sec': 'second',
  'minute': 'minute',
  'minutes': 'minute',
  'min': 'minute',
  'hour': 'hour',
  'hours': 'hour',
  'day': 'day',
  'days': 'day',
  'week': 'week',
  'weeks': 'week',
  'month': 'month',
  'months': 'month',
  'year': 'year',
  'years': 'year',
  
  // Speed
  'mph': 'mile_per_hour',
  'kph': 'kilometer_per_hour',
  'km/h': 'kilometer_per_hour',
  'm/s': 'meter_per_second',
  
  // Data
  'byte': 'byte',
  'bytes': 'byte',
  'kilobyte': 'kb',
  'megabyte': 'mb',
  'gigabyte': 'gb',
  'terabyte': 'tb',
};

// Conversion keywords
const conversionKeywords = [
  'to',
  'in',
  'into',
  'convert',
  'equals',
  '=',
  'is',
  'as',
];

/**
 * Parse natural language query
 * @param {string} query - Natural language query like "guz to feet" or "10 meters to feet"
 * @returns {object|null} - Parsed conversion object or null
 */
export const parseNaturalLanguageQuery = (query) => {
  if (!query || typeof query !== 'string') return null;
  
  const lowerQuery = query.toLowerCase().trim();
  
  // Find conversion keyword
  let keywordIndex = -1;
  let foundKeyword = '';
  for (const keyword of conversionKeywords) {
    const index = lowerQuery.indexOf(keyword);
    if (index !== -1) {
      keywordIndex = index;
      foundKeyword = keyword;
      break;
    }
  }
  
  if (keywordIndex === -1) return null;
  
  // Split query into from and to parts
  const fromPart = lowerQuery.substring(0, keywordIndex).trim();
  const toPart = lowerQuery.substring(keywordIndex + foundKeyword.length).trim();
  
  if (!fromPart || !toPart) return null;
  
  // Extract numeric value from fromPart (e.g., "10 meters" -> "10")
  const valueMatch = fromPart.match(/^(\d+\.?\d*)\s+/);
  const value = valueMatch ? valueMatch[1] : '1';
  
  // Extract unit name from fromPart (remove numeric value if present)
  const fromUnitName = valueMatch ? fromPart.replace(/^\d+\.?\d*\s+/, '') : fromPart;
  
  // Normalize unit names
  const fromUnit = normalizeUnitName(fromUnitName);
  const toUnit = normalizeUnitName(toPart);
  
  if (!fromUnit || !toUnit) return null;
  
  // Find the category and unit keys
  const fromResult = findUnitInCategories(fromUnit);
  const toResult = findUnitInCategories(toUnit);
  
  if (!fromResult || !toResult) {
    return null;
  }
  
  // Check if both units are in the same category
  if (fromResult.category !== toResult.category) {
    return null;
  }
  
  return {
    category: fromResult.category,
    fromUnit: fromResult.unitKey,
    toUnit: toResult.unitKey,
    value: value,
  };
};

/**
 * Normalize unit name to standard form
 */
const normalizeUnitName = (name) => {
  const cleaned = name.trim().toLowerCase();
  return unitNameMappings[cleaned] || cleaned;
};

/**
 * Find unit in all categories
 */
const findUnitInCategories = (unitName) => {
  const searchTerm = unitName.toLowerCase().replace(/[\s_]/g, '');
  const matches = [];
  
  for (const [categoryKey, categoryData] of Object.entries(unitCategories)) {
    for (const [unitKey, unitData] of Object.entries(categoryData.units)) {
      let matchScore = 0;
      
      // Check exact key match (highest priority)
      if (unitKey.toLowerCase() === searchTerm) {
        return { category: categoryKey, unitKey };
      }
      
      // Check exact name match (high priority)
      const cleanName = unitData.name.toLowerCase().replace(/[\s_]/g, '');
      if (cleanName === searchTerm) {
        return { category: categoryKey, unitKey };
      }
      
      // Check symbol match (high priority)
      if (unitData.symbol) {
        const cleanSymbol = unitData.symbol.toLowerCase().replace(/[\s_]/g, '');
        if (cleanSymbol === searchTerm) {
          return { category: categoryKey, unitKey };
        }
      }
      
      // Check if unit name starts with search term (medium priority)
      if (cleanName.startsWith(searchTerm)) {
        matchScore = 50;
        matches.push({ category: categoryKey, unitKey, score: matchScore });
        continue;
      }
      
      // Check if search term starts with unit name (medium priority)
      if (searchTerm.startsWith(cleanName)) {
        matchScore = 40;
        matches.push({ category: categoryKey, unitKey, score: matchScore });
        continue;
      }
      
      // Check if unit name contains search term (low priority)
      if (cleanName.includes(searchTerm)) {
        matchScore = 30;
        matches.push({ category: categoryKey, unitKey, score: matchScore });
        continue;
      }
      
      // Check if search term contains unit name (low priority)
      if (searchTerm.includes(cleanName)) {
        matchScore = 20;
        matches.push({ category: categoryKey, unitKey, score: matchScore });
        continue;
      }
      
      // Check if unit key contains search term (very low priority)
      const cleanKey = unitKey.toLowerCase().replace(/[\s_]/g, '');
      if (cleanKey.includes(searchTerm)) {
        matchScore = 10;
        matches.push({ category: categoryKey, unitKey, score: matchScore });
        continue;
      }
    }
  }
  
  // Return the best match if any
  if (matches.length > 0) {
    matches.sort((a, b) => b.score - a.score);
    return { category: matches[0].category, unitKey: matches[0].unitKey };
  }
  
  return null;
};

/**
 * Search for units by name
 * @param {string} query - Search query
 * @returns {array} - Array of matching units
 */
export const searchUnits = (query) => {
  if (!query || typeof query !== 'string') return [];
  
  const searchTerm = query.toLowerCase().trim().replace(/[\s_]/g, '');
  const results = [];
  
  for (const [categoryKey, categoryData] of Object.entries(unitCategories)) {
    for (const [unitKey, unitData] of Object.entries(categoryData.units)) {
      const cleanName = unitData.name.toLowerCase().replace(/[\s_]/g, '');
      const cleanKey = unitKey.toLowerCase().replace(/[\s_]/g, '');
      const cleanSymbol = (unitData.symbol || '').toLowerCase().replace(/[\s_]/g, '');
      let matchScore = 0;
      
      // Check exact key match (highest priority)
      if (cleanKey === searchTerm) {
        matchScore = 100;
        results.push({
          category: categoryKey,
          categoryData,
          unitKey,
          unitData,
          matchScore
        });
        continue;
      }
      
      // Check exact name match (high priority)
      if (cleanName === searchTerm) {
        matchScore = 95;
        results.push({
          category: categoryKey,
          categoryData,
          unitKey,
          unitData,
          matchScore
        });
        continue;
      }
      
      // Check exact symbol match (high priority)
      if (cleanSymbol === searchTerm) {
        matchScore = 90;
        results.push({
          category: categoryKey,
          categoryData,
          unitKey,
          unitData,
          matchScore
        });
        continue;
      }
      
      // Check if unit name starts with search term (medium-high priority)
      if (cleanName.startsWith(searchTerm)) {
        matchScore = 70;
        results.push({
          category: categoryKey,
          categoryData,
          unitKey,
          unitData,
          matchScore
        });
        continue;
      }
      
      // Check if search term starts with unit name (medium priority)
      if (searchTerm.startsWith(cleanName)) {
        matchScore = 60;
        results.push({
          category: categoryKey,
          categoryData,
          unitKey,
          unitData,
          matchScore
        });
        continue;
      }
      
      // Check if unit name contains search term (medium-low priority)
      if (cleanName.includes(searchTerm)) {
        matchScore = 50;
        results.push({
          category: categoryKey,
          categoryData,
          unitKey,
          unitData,
          matchScore
        });
        continue;
      }
      
      // Check if search term contains unit name (low priority)
      if (searchTerm.includes(cleanName)) {
        matchScore = 40;
        results.push({
          category: categoryKey,
          categoryData,
          unitKey,
          unitData,
          matchScore
        });
        continue;
      }
      
      // Check if unit key contains search term (very low priority)
      if (cleanKey.includes(searchTerm)) {
        matchScore = 30;
        results.push({
          category: categoryKey,
          categoryData,
          unitKey,
          unitData,
          matchScore
        });
        continue;
      }
      
      // Check if symbol contains search term (very low priority)
      if (cleanSymbol.includes(searchTerm)) {
        matchScore = 20;
        results.push({
          category: categoryKey,
          categoryData,
          unitKey,
          unitData,
          matchScore
        });
        continue;
      }
    }
  }
  
  // Sort by match score and relevance
  return results.sort((a, b) => b.matchScore - a.matchScore);
};

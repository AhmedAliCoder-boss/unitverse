// UniRate API Service for currency exchange rates

const API_BASE_URL = 'https://api.unirateapi.com/api';
const API_KEY = import.meta.env.VITE_UNIRATE_API_KEY || 'b4aJr4LeGf4mgkIj8PbLtehxXWBDtu6u4hsUmHAx44xO7Q8YzCCEzZVUhy0P8hwj';

// Common currencies
export const currencies = {
  USD: { name: 'US Dollar', symbol: '$' },
  EUR: { name: 'Euro', symbol: '€' },
  GBP: { name: 'British Pound', symbol: '£' },
  JPY: { name: 'Japanese Yen', symbol: '¥' },
  CAD: { name: 'Canadian Dollar', symbol: '$' },
  AUD: { name: 'Australian Dollar', symbol: '$' },
  CHF: { name: 'Swiss Franc', symbol: 'Fr' },
  CNY: { name: 'Chinese Yuan', symbol: '¥' },
  INR: { name: 'Indian Rupee', symbol: '₹' },
  MXN: { name: 'Mexican Peso', symbol: '$' },
  BRL: { name: 'Brazilian Real', symbol: 'R$' },
  KRW: { name: 'South Korean Won', symbol: '₩' },
  SGD: { name: 'Singapore Dollar', symbol: '$' },
  HKD: { name: 'Hong Kong Dollar', symbol: '$' },
  NOK: { name: 'Norwegian Krone', symbol: 'kr' },
  SEK: { name: 'Swedish Krona', symbol: 'kr' },
  NZD: { name: 'New Zealand Dollar', symbol: '$' },
  ZAR: { name: 'South African Rand', symbol: 'R' },
  RUB: { name: 'Russian Ruble', symbol: '₽' },
  TRY: { name: 'Turkish Lira', symbol: '₺' },
};

// Fetch exchange rates for a base currency
export const fetchExchangeRates = async (baseCurrency = 'USD') => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/rates?api_key=${API_KEY}&from=${baseCurrency}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch exchange rates');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    throw error;
  }
};

// Convert amount between currencies
export const convertCurrency = async (amount, fromCurrency, toCurrency) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/convert?api_key=${API_KEY}&from=${fromCurrency}&to=${toCurrency}&amount=${amount}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to convert currency');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error converting currency:', error);
    throw error;
  }
};

// Get list of available currencies
export const getAvailableCurrencies = () => {
  return Object.keys(currencies);
};

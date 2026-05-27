import { configureStore } from '@reduxjs/toolkit';
import conversionReducer from './slices/conversionSlice';
import historyReducer from './slices/historySlice';
import favoritesReducer from './slices/favoritesSlice';
import uiReducer from './slices/uiSlice';
import themeReducer from './slices/themeSlice';

// Load state from localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('unitverseState');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

// Save state to localStorage
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('unitverseState', serializedState);
  } catch (err) {
    // Ignore write errors
  }
};

const preloadedState = loadState();

const store = configureStore({
  reducer: {
    conversion: conversionReducer,
    history: historyReducer,
    favorites: favoritesReducer,
    ui: uiReducer,
    theme: themeReducer,
  },
  preloadedState,
});

// Subscribe to store changes to save to localStorage
store.subscribe(() => {
  saveState({
    conversion: store.getState().conversion,
    history: store.getState().history,
    favorites: store.getState().favorites,
    ui: store.getState().ui,
    theme: store.getState().theme,
  });
});

// Initialize theme on app load
const initializeTheme = () => {
  const theme = store.getState().theme.theme;
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

initializeTheme();

export default store;

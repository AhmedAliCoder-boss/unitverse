import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      // Ensure items is always an array
      if (!Array.isArray(state.items)) {
        state.items = [];
      }
      
      const newItem = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...action.payload,
      };
      // Check if already exists
      const exists = state.items.find(
        item => 
          item.category === newItem.category &&
          item.fromUnit === newItem.fromUnit &&
          item.toUnit === newItem.toUnit
      );
      if (!exists) {
        state.items.push(newItem);
      }
    },
    removeFromFavorites: (state, action) => {
      // Ensure items is always an array
      if (!Array.isArray(state.items)) {
        state.items = [];
      }
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearFavorites: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToFavorites,
  removeFromFavorites,
  clearFavorites,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;

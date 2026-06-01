import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    addToHistory: (state, action) => {
      // Ensure items is always an array
      if (!Array.isArray(state.items)) {
        state.items = [];
      }
      
      const newItem = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...action.payload,
      };
      // Add to beginning of array
      state.items.unshift(newItem);
      // Keep only last 50 items
      if (state.items.length > 50) {
        state.items = state.items.slice(0, 50);
      }
    },
    removeFromHistory: (state, action) => {
      // Ensure items is always an array
      if (!Array.isArray(state.items)) {
        state.items = [];
      }
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearHistory: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToHistory,
  removeFromHistory,
  clearHistory,
} = historySlice.actions;

export default historySlice.reducer;

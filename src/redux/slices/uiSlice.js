import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentView: 'home', // 'home', 'converter', 'history', 'favorites', 'calculator', 'percentage', 'bmi', 'reference', 'fraction', 'average', 'grade', 'gpa', 'mortgage', 'compound', 'notepad'
  sidebarOpen: true,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setCurrentView: (state, action) => {
      state.currentView = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
  },
});

export const {
  setCurrentView,
  toggleSidebar,
  setSidebarOpen,
} = uiSlice.actions;

export default uiSlice.reducer;

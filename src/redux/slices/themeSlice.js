import { createSlice } from '@reduxjs/toolkit';

// Load theme from localStorage
const loadTheme = () => {
  try {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  } catch (err) {
    return 'light';
  }
};

const initialState = {
  theme: loadTheme(),
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      // Save to localStorage
      localStorage.setItem('theme', state.theme);
      // Apply to document
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem('theme', state.theme);
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;

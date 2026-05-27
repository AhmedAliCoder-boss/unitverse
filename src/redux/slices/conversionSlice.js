import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  category: 'length',
  value: '',
  fromUnit: 'm',
  toUnit: 'km',
  result: '',
};

const conversionSlice = createSlice({
  name: 'conversion',
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setValue: (state, action) => {
      state.value = action.payload;
    },
    setFromUnit: (state, action) => {
      state.fromUnit = action.payload;
    },
    setToUnit: (state, action) => {
      state.toUnit = action.payload;
    },
    setResult: (state, action) => {
      state.result = action.payload;
    },
    swapUnits: (state) => {
      const temp = state.fromUnit;
      state.fromUnit = state.toUnit;
      state.toUnit = temp;
    },
    resetConversion: (state) => {
      state.value = '';
      state.result = '';
    },
    setAll: (state, action) => {
      state.category = action.payload.category;
      state.value = action.payload.value;
      state.fromUnit = action.payload.fromUnit;
      state.toUnit = action.payload.toUnit;
      state.result = action.payload.result;
    },
  },
});

export const {
  setCategory,
  setValue,
  setFromUnit,
  setToUnit,
  setResult,
  swapUnits,
  resetConversion,
  setAll,
} = conversionSlice.actions;

export default conversionSlice.reducer;

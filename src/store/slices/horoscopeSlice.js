import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedZodiac: null,
  horoscopeData: null,
  loading: false,
};

const horoscopeSlice = createSlice({
  name: 'horoscope',
  initialState,
  reducers: {
    setSelectedZodiac: (state, action) => {
      state.selectedZodiac = action.payload;
    },
    setHoroscopeData: (state, action) => {
      state.horoscopeData = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    clearHoroscopeData: (state) => {
      state.selectedZodiac = null;
      state.horoscopeData = null;
      state.loading = false;
    },
  },
});

export const { setSelectedZodiac, setHoroscopeData, setLoading, clearHoroscopeData } = horoscopeSlice.actions;

export default horoscopeSlice.reducer;
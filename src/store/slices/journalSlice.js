import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  entries: {},
};

const journalSlice = createSlice({
  name: 'journal',
  initialState,
  reducers: {
    saveEntry: (state, action) => {
      const { date, text } = action.payload;
      state.entries[date] = text;
    },
    loadState: (state, action) => {
      return action.payload;
    },
  },
});

export const { saveEntry, loadState } = journalSlice.actions;
export default journalSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AppState } from '../types';

const initialState: AppState = {
  language: 'ENG',
  searchActive: false,
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
    },
    toggleSearch: (state) => {
      state.searchActive = !state.searchActive;
    },
  },
});

export const { setLanguage, toggleSearch } = appSlice.actions;
export default appSlice.reducer;

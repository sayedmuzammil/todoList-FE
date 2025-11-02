import { createSlice } from '@reduxjs/toolkit';

type ThemeState = {
  isDarkMode: boolean;
};

const getInitialState = () => {
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'dark') {
    return { isDarkMode: true };
  } else {
    return { isDarkMode: false };
  }
};

const initialState: ThemeState = getInitialState();

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.isDarkMode = !state.isDarkMode;

      const newMode = state.isDarkMode ? 'dark' : 'light';
      localStorage.setItem('theme', newMode);

      if (newMode === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
  },
});

export const { toggleDarkMode } = themeSlice.actions;

export default themeSlice.reducer;

import { configureStore } from '@reduxjs/toolkit';
import themeReducer from '@/redux/themeSlice';
import filterReducer from '@/redux/filterSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    filter: filterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

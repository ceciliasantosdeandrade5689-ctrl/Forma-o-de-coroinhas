import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import moduleReducer from './slices/moduleSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    modules: moduleReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { configureStore } from '@reduxjs/toolkit';
import cartSliceReducer from './cartSlice';
import authSliceReducer from './authSlice';

const store = configureStore({
  reducer: {
    cart: cartSliceReducer,
    auth: authSliceReducer,
  },
  devTools: true,
});

export default store;

import { configureStore } from '@reduxjs/toolkit';
import counterCartReducer from './counterCart';

const store = configureStore({
  reducer: {
    cart: counterCartReducer,
  },
});

export default store;
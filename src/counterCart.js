import { createSlice } from '@reduxjs/toolkit';

const initialState = { cart: [] };

const counterCart = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addCart: (state, action) => {
      state.cart.push(action.payload);
    },
    removeFromCart: (state, action) => {
      state.cart.splice(action.payload, 1);
    },
    reset: (state) => {
      state.cart = [];
    },
  },
});

export const { addCart, removeFromCart, reset } = counterCart.actions;
export default counterCart.reducer;
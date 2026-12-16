import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }

      state.totalQuantity += 1;
    },

    removeItem: (state, action) => {
      const itemIndex = state.items.findIndex(
  (item) => item.id === action.payload
);
      

      if (itemIndex !== -1) {
        const removedItem = state.items.splice(itemIndex, 1)[0];
        state.totalQuantity -= removedItem.quantity;
      }
    },

    updateQuantity: (state, action) => {
      const itemIndex = state.items.findIndex(
        (item) => item.id === action.payload.id
      );

      if (itemIndex !== -1) {
        const item = state.items[itemIndex];
        const quantityDifference = action.payload.quantity - item.quantity;

        if (action.payload.quantity <= 0) {
          state.items.splice(itemIndex, 1);
        } else {
          item.quantity = action.payload.quantity;
        }

        state.totalQuantity += quantityDifference;
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
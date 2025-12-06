import { createSlice } from "@reduxjs/toolkit";
import { addItemsTocartThunk } from "./cartAsyncThunk";

const initialState = {
  error: null,
  success: false,
  cartItem: JSON.parse(localStorage.getItem('cartItem'))||  [],
  loading: false,
  message: null,
  removingId:null,
  shipingInfo: JSON.parse(localStorage.getItem('shhipingInfo')) || {}
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    removeError(state) {
      state.error = null;
    },
    removeMessage(state) {
      state.message = null;
    },
    removeItemFromCart:(state,action)=>{
      state.removingId = action.payload;
      state.cartItem = state.cartItem.filter((item)=> item.product !== action.payload);
      localStorage.setItem('cartItem',JSON.stringify(state.cartItem));
      state.removingId = null;
    },
    saveShingInfo:(state,action)=>{
      state.shipingInfo = action.payload;
      localStorage.setItem('shhipingInfo', JSON.stringify(action.payload));
    },
    clearCart:(state)=>{
      state.cartItem =[],
      localStorage.removeItem('cartItem');
    }

  },
  extraReducers: (builder) => {
    builder
      .addCase(addItemsTocartThunk.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addItemsTocartThunk.fulfilled, (state, action) => {
        const item = action.payload;
        console.log(item);

        const existence = state.cartItem.find((i) => i.product === item.product);
        if (existence) {
          existence.quantity = item.quantity;
          state.message = `updated ${item.name} in the cart`;
        } else {
          state.cartItem.push(item);
          state.message = `${item.name} is added to cart`;
        }
        state.loading = false;
        state.error = null;
        state.success = true;
        localStorage.setItem('cartItem', JSON.stringify(state.cartItem));

      })
      .addCase(addItemsTocartThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "An Error occured";
      });
  },
});

export const { removeError,removeItemFromCart,saveShingInfo, removeMessage,clearCart } = cartSlice.actions;
export default cartSlice.reducer;

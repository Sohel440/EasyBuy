import { createSlice } from "@reduxjs/toolkit";
import { createAdminProduct, fetchAdminProductThunk } from "./adminThunk";

const initialState = {
    products:[],
    success:false,
    loading:false,
    error:null
};
const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {

    removeErrors:(state)=>{
        state.error = null
    },
    removeSuceess:(state)=>{
        state.success = false
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAdminProductThunk.pending , (state)=>{
        state.loading=true;
        state.error = null;

    })
    .addCase(fetchAdminProductThunk.fulfilled , (state, action)=>{
        state.loading = false;
        state.products= action.payload.products;
        state.success = action.payload.success;

    })
    .addCase(fetchAdminProductThunk.rejected, (state, action)=>{
        state.loading =false;
        state.error = action.payload?.message || 'Admin product not fecth';
    })


    // create a new data
    builder.addCase(createAdminProduct.pending , (state)=>{
        state.loading=true;
        state.error = null;

    })
    .addCase(createAdminProduct.fulfilled , (state, action)=>{
        state.loading = false;
        state.products.push(action.payload.product);
        state.success = action.payload.success;

    })
    .addCase(createAdminProduct.rejected, (state, action)=>{
        state.loading =false;
        state.error = action.payload?.message || 'Product creation failed';
    })

  },
});

export const { removeErrors , removeSuceess } = adminSlice.actions;
export default adminSlice.reducer;

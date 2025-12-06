import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const addItemsTocartThunk = createAsyncThunk(
  "cart/addItemToCart",
  async ({ id, quantity:quantity }, { rejectWithValue }) => {

    try {
        const {data} = await axios.get(`/api/v1/product/${id}`);
        console.log(quantity);
        return {
            product: data.product._id,
            name:data.product.name,
            price:data.product.price,
            image:data.product.image[0].url,
            stock:data.product.stock,
            quantity
        };
    } catch (error) {
        return rejectWithValue(error.response?.data || 'An error occured!')
    }
  }
);

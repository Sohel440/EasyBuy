import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';


// fetch all product 
export const fetchAdminProductThunk = createAsyncThunk(
  "admin/fetchAdminProductThunk",
  async (_, { rejectWithValue }) => {

    try {
        
        const {data} = await axios.get('/api/v1/admin/products', {withCredentials:true});
       // console.log("admin product : ", data);
        return data;

    } catch (error) {
        return rejectWithValue(error.response?.data || 'An error occured in product fetch!')
    }
  }
);


export const createAdminProduct = createAsyncThunk(
  "admin/createAdminOrder",
  async (myData, { rejectWithValue }) => {

    try {
      const config = {
        headers:{
          'Content-Types':'multipart/form-data',
          withCredentials:true
        }
      }
        
        const {data} = await axios.post('/api/v1/admin/product/create',myData, config);
        console.log(" product create : ", data);
        return data;

    } catch (error) {
        return rejectWithValue(error.response?.data || 'An error occured in product fetch!')
    }
  }
);
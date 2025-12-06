import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'
export const getProduct = createAsyncThunk('product/getProduct', async({keyword, page=1, category} , {rejectWithValue})=>{
    try {
        let link = '/api/v1/products?page='+page;
        if(category){
            link += `&category=${category}`
        }
        if(keyword){
            link += `&keyword=${keyword}`
        }

        // const link = keyword ?`/api/v1/products/?keyword=${encodeURIComponent(keyword)}&page=${page}` :`/api/v1/products?&page=${page}`;
        const {data} = await axios.get(link ,);
         // console.log(data);
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data|| "an error occure")
    }
})
export const getproductDetails = createAsyncThunk('product/getproductDetails', async(id , {rejectWithValue})=>{
    try {
        const link = `/api/v1/product/${id}`;
        const {data} = await axios.get(link);
      //  console.log(data);
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data|| "an error occure")
    }
})


// add review 
export const createReviewThunk = createAsyncThunk('product/createReviewThunk', async({rating , comment , productId} , {rejectWithValue})=>{
    try {
        const config ={
            headers:{
                'Content-Types':'application/json'
            }
        }
        const link = `/api/v1/review`;
        const {data} = await axios.post(link,{rating , comment , productId} , config);
       // console.log("review data", data);
        return data;
    } catch (error) {
        console.log("Error in review : ", error)
        return rejectWithValue(error.response?.data|| "an error occure in review")
    }
})
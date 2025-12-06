import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const createOrder= createAsyncThunk("order/createOrder", async( order, {rejectWithValue})=>{
    try {

        const config={
            headers:{
                'Content-Type':'application/json',
                 withCredentials: true,
            }
        }

        const {data} = await axios.post('/api/v1/new/order', order , config);
        console.log("create order: ", data);
        return data;
        
    } catch (error) {
        console.log(error);
        return rejectWithValue(error?.response?.data || "Order creation failed")
    }
});


export const getMyOrderThunk= createAsyncThunk("order/getmyorder", async( _, {rejectWithValue})=>{
    try {
        const {data} = await axios.get('/api/v1/orders/user', {
           // withCredentials:true
        });
        console.log("get user orders : ", data);
        return data;
        
    } catch (error) {
        console.log(error);
        return rejectWithValue(error?.response?.data?.message || "Order creation failed")
    }
});


export const getOrderDetails= createAsyncThunk("order/getOrderdetails", async(id, {rejectWithValue})=>{
    try {
        const {data} = await axios.get(`/api/v1/order/${id}`, {
           // withCredentials:true
        });
        console.log("get user orders : ", data);
        return data;
        
    } catch (error) {
        console.log(error);
        return rejectWithValue(error?.response?.data?.message || "Order creation failed")
    }
});



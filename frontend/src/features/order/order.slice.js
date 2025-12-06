import {createSlice} from '@reduxjs/toolkit';
import axios from 'axios';
import { createOrder, getMyOrderThunk, getOrderDetails } from './orderAsynThunk';

const initialState = {
    success: false,
    loading:false,
    error:null,
    orders:[],
    order: {}
} 
const orderSlice = createSlice({
    name : "order",
    initialState,
    reducers:{

        removeErrors:(state)=>{
            state.error= null;
        },
        removeSuccess:(state)=>{
            state.success= false;
        }
    },

    extraReducers:(builder)=>{
        builder.addCase(createOrder.pending, (state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(createOrder.fulfilled, (state , action)=>{

            state.loading = false;
            state.order = action.payload.order;
            state.success = action.payload.success;

        })
        .addCase(createOrder.rejected , (state, action)=>{
            state.loading = false;
            state.error =  action.payload?.message || 'Some thunk went wrong';
        })

        // get my order slice 

        builder.addCase(getMyOrderThunk.pending, (state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(getMyOrderThunk.fulfilled, (state , action)=>{

            state.loading = false;
            state.orders =  action.payload.orders;
            console.log(action.payload.orders)
            state.success = action.payload.success;

        })
        .addCase(getMyOrderThunk.rejected , (state, action)=>{
            state.loading = false;
            state.error =  action.payload?.message || 'orders get failed';
        })

        // get single order details

         builder.addCase(getOrderDetails.pending, (state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(getOrderDetails.fulfilled, (state , action)=>{

            state.loading = false;
            state.order =  action.payload.order;
            console.log(action.payload.order)
            state.success = action.payload.success;

        })
        .addCase(getOrderDetails.rejected , (state, action)=>{
            state.loading = false;
            state.error =  action.payload?.message || 'orders get failed';
        })
    }
});

export const {removeErrors, removeSuccess} = orderSlice.actions;
export default orderSlice.reducer;

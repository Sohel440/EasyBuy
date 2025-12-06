import { buildCreateSlice, createSlice } from '@reduxjs/toolkit'
import { createReviewThunk, getProduct, getproductDetails } from './productAsyncThunk.js';

const initialState ={
    products:[],
    productCount:0,
    loading:false,
    error:null,
    product:null,
    resultPerPage:4,
    totalPages:0,
    reviewLoading:false,
    reviewSuccess:false,
}

export const productSlice= createSlice({
    name:'Product',
    initialState,
    reducers:{
        removeErrors:(state)=>{
            state.error = null
        },
        removeSuccess:(state)=>{
            state.reviewSuccess=false
        }
    },

    extraReducers :(builder)=>{
        builder.addCase( getProduct.pending, (state , action)=>{
            state.loading = true;
            state.error = null;
            
        }).addCase( getProduct.fulfilled, (state , action)=>{
            console.log('Fulfilled action payload', action.payload);
            state.loading = false;
            state.error =  null;
            state.products = action.payload.products;
            state.productCount = action.payload.productCount;
            state.resultPerPage = action.payload.resultPerPage;
            state.totalPages = action.payload.totalPages;
            
        }).addCase( getProduct.rejected, (state , action)=>{
            console.log('error action payload', action);
            state.loading = false;
            state.error =  action.payload|| 'Some thunk went wrong';
            state.products =[];
        })

        builder.addCase(getproductDetails.pending, (state, action)=>{
            state.loading = true;
            state.error = null;
        }).addCase(getproductDetails.fulfilled, (state, action)=>{
            state.product = action.payload.product;
            console.log(action.payload);
            state.loading = false;
            state.error = null;
        }).addCase( getproductDetails.rejected, (state , action)=>{
            console.log('error action payload', action);
            state.loading = false;
            state.error =  action.payload|| 'Some thunk went wrong';
        })

        //create a review 
        
        builder.addCase(createReviewThunk.pending, (state, action)=>{
            state.reviewLoading = true;
            state.error = null;
        }).addCase(createReviewThunk.fulfilled, (state, action)=>{
           state.reviewLoading = false;
           state.reviewSuccess = true;
        }).addCase( createReviewThunk.rejected, (state , action)=>{
            console.log('error action payload', action);
            state.loading = false;
            state.error =  action.payload|| 'Some thunk went wrong';
        })


    }
    
});

export const {removeErrors, removeSuccess} = productSlice.actions;
export default productSlice.reducer;

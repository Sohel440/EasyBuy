import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';

export const userRegister = createAsyncThunk("user/register", async(userData, {rejectWithValue} )=> {
    try {
        // const config ={
        //     headers:{
        //         'Content-Type':'multipart/form-data'
        //     },
        // }
        const { data } = await axios.post(
          "/api/v1/user/register",
          userData,
          {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
          }
        );

        console.log("Registration Data");
        return data;

    } catch (error) {
        console.log("User register error: ", error);
        return rejectWithValue(
        error.response?.data?.message || error.message || "Server Error"
      );
    }
})

export const userLogin = createAsyncThunk("user/login", async({email, password}, {rejectWithValue})=>{
  try {
    const config ={
      headers:{
        'Content-Type':'application/json'
      }
    }
    const { data } = await axios.post('/api/v1/user/login' , {email:email, password:password}, config);
    console.log(data)
    return data;
  } catch (error) {
    console.log("User register error: ", error);
        return rejectWithValue(
        error.response?.data?.message || error.message || "Server Error"
        )
  }
})

export const loadUser = createAsyncThunk('user/loadUser', async(_,{rejectWithValue})=>{
  try {
    const {data} = await axios.get('/api/v1/user/profile');
    console.log('loaduser: ', data);
    
    return data;

  } catch (error) {
    return rejectWithValue(error.message?.data || 'No User found')
  }
});

export const logoutForReact = createAsyncThunk('user/logout', async(_ , {rejectWithValue})=>{
  try {
    const {data} = await axios.post('/api/v1/user/logout',{withCredentials:true});
    return data;

  } catch (error) {
    console.log(error);
    return rejectWithValue(error.message?.data || 'Logout failed')

    // return rejectWithValue(error.message || 'Failed to logout')
  }
})

export const updateUserThunk = createAsyncThunk('user/update', async(userData,{rejectWithValue})=>{
  try {
    const config = {
      headers:{
        'Content-Type':'multipart/form-data'
      }
    }
    const {data } = await axios.post('/api/v1/user/profile/update', userData, config);
    return data;

  } catch (error) {
    console.log(error)
    return rejectWithValue(error.message || 'Update user error');
  }
})

export const updatePasswordThunk = createAsyncThunk("/update/password", async(myform , {rejectWithValue})=>{
  try {
    const config ={
      headers:{
        'Content-Type':'application/json'
      }
    }

    const {data}  = await axios.post('/api/v1/user/password/update', myform , config);
    return data;

  } catch (error) {
    console.log(error);
    console.log(error);

    return rejectWithValue(error.response?.data.message ||" Password Update failed");
  }
});

export const ForgotPasswordThunk = createAsyncThunk("/forgot/password", async(myform , {rejectWithValue})=>{
  try {
    const config ={
      headers:{
        'Content-Type':'application/json'
      }
    }

    const {data}  = await axios.post('/api/v1/user/password/forgot', myform , config);
    return data;

  } catch (error) {
    console.log(error);
    return rejectWithValue(error.response?.data.message ||" Email send failed");
  }
})

export const resetPasswordThunk = createAsyncThunk("/reset/password", async({token , userData} , {rejectWithValue})=>{
  try {
    const config ={
      headers:{
        'Content-Type':'application/json'
      }
    }

    const {data}  = await axios.post(`/api/v1/user/reset/${token}`, userData , config);
    return data;

  } catch (error) {
    console.log(error);
    return rejectWithValue(error.response?.data.message ||" Reset password failed");
  }
})
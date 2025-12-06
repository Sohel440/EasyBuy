import React from 'react'
import '../UserStyles/Form.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageTitle from '../components/PageTitle';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ForgotPasswordThunk } from '../features/user/userAsyncThunk';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { removeError, removeSuccess } from '../features/user/user.silce';
import Loader from '../components/Loader';

const ForgorPassword = () => {
    const [email , setEmail] = useState("");
    const {loading  , error , success , message} = useSelector(state => state.user);
    const dispatch = useDispatch();
    const navigate  =useNavigate();

    const forgotPassworSubmit = (e)=>{
        e.preventDefault();
        const myForm = new FormData();
        myForm.set("email", email);
        dispatch(ForgotPasswordThunk(myForm));
        setEmail("");
    }

    useEffect(()=>{
        if(error){
            toast.error(error, {position: 'top-center', autoClose:3000});
            dispatch(removeError());
        }
    },[dispatch,error]);
    useEffect(()=>{
        if(success){
            toast.success(message, {position: 'top-center', autoClose:3000});
            dispatch(removeSuccess());
        }
    },[dispatch,success , message]);
  return (
    <>
   {loading ? (<Loader/>): ( <>
    <Navbar/>
    <PageTitle title ={"Forget password"}/>
    <div className='container forgot-container'>
        <div className="form-content email-group rounded">

      <form action="" className='form' onSubmit={forgotPassworSubmit}>
        <h2 className='text-2xl'>Forgot password ? </h2>
        <div className="input-group">
            <input type="email"placeholder='Enter your register email' name='email' value={email} onChange={(e)=> setEmail(e.target.value)}/>
        </div>
        <button className='!bg-pink-600 !text-white hover:!bg-pink-500 authBtn '>{loading ?'Sending....' : 'Send'}</button>
      </form>
        </div>
    </div>
    <Footer/>
    </>)}
    </>
  )
}

export default ForgorPassword

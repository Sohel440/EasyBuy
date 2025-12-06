import React, { useEffect, useState } from 'react'
import '../UserStyles/Form.css';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { userLogin } from '../features/user/userAsyncThunk';
import { toast } from 'react-toastify';
import { removeError, removeSuccess } from '../features/user/user.silce';

const Login = () => {
  const [loginEmail , setLoginEmail] = useState("");
  const [loginPassword , setLoginPassword] = useState("");
  const {loading ,isAuthenticated, error, user, success} = useSelector(state=>state.user);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get('redirect') ||"/";



  const loginSubmit =(e)=>{
    e.preventDefault();
    console.log("hello");
    dispatch(userLogin({email:loginEmail,password:loginPassword}));

  }
  useEffect(()=>{
    if(success){
        toast.success("Login Successful",{position:"top-center", autoClose:3000});
        dispatch(removeSuccess());
    }
  },[dispatch, success])
  useEffect(()=>{
    if(error){
        toast.error(error,{position:"top-center", autoClose:3000});
        dispatch(removeError());
    }
  },[dispatch, error])
  useEffect(()=>{
    if(isAuthenticated){
        navigate(redirect);

    }
  },[ isAuthenticated])
  return (
    <div className='form-container container'>
      <div className="form-content">
         <form action=""className='form' onSubmit={loginSubmit}>
            <div className='input-group'>
                <input type="text" placeholder='Email' name='email' value={loginEmail} onChange={(e)=> setLoginEmail(e.target.value)}/>
            </div>
            <div className='input-group'>
                <input type="password" placeholder='Password' value={loginPassword} onChange={(e)=> setLoginPassword(e.target.value)}/>
            </div>
            <button className='authBtn'>Sign in</button>
            <p className="form-links">Forgot your password ? <Link to={'/password/forgot'}>Reset Here</Link></p>
            <p className="form-links">Don't have an Account ? <Link to={'/register'}>Register</Link></p>
         </form>
      </div>
    </div>
  )
}

export default Login

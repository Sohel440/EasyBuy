import React from 'react'
import '../UserStyles/Form.css';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updatePasswordThunk } from '../features/user/userAsyncThunk';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { removeError, removeSuccess } from '../features/user/user.silce';
import Loader from '../components/Loader';

const UpdatePassword = () => {
    const {success , loading , error} = useSelector(state=>state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [oldPassword , setOldPassword] = useState("");
    const [newPassword , setNewPassword] = useState("");
    const [confirmPassword , setConfirmPassword] = useState("");
    const updatePasswordSubmit =(e)=>{
        e.preventDefault();
        const myForm = new FormData();
        myForm.set("oldPassword", oldPassword);
        myForm.set("newPassword", newPassword);
        myForm.set("confirmPassword", confirmPassword);
        dispatch(updatePasswordThunk(myForm));
        // if (!error) {
          
        // }
        // console.log(myForm);
        // console.log(oldPassword, newPassword, confirmPassword)

    }

    useEffect(()=>{
        if(error){
            toast.error(error, {position:'top-center', autoClose:3000});
            dispatch(removeError());
        }
    },[dispatch , error])
    useEffect(()=>{
        if(success){
            toast.success("Password updated successfully", {
            position: "top-center",
            autoClose: 3000,
          });
          dispatch(removeSuccess())
          //
          navigate("/profile");
        }
    },[dispatch , success])
   
  return (
    <>
    {loading ? (<Loader/>): (<>
    <Navbar/>
    <PageTitle title ="Password Update"/>
    <div className='container update-container'>
         <div className="form-content">
            <form action="" className='form' encType='multipart/form-data' onSubmit={updatePasswordSubmit} >

            <h2>Update Password</h2>
            
            <div className="input-group">
                <input type="password" value={oldPassword}  name='oldPassword'placeholder='Old password' onChange={(e)=>setOldPassword(e.target.value)} />
            </div>
            <div className="input-group">
                <input type="password"  name='newPassword'placeholder='New password' value={newPassword} onChange={(e)=>setNewPassword(e.target.value)}  />
            </div>
            <div className="input-group">
                <input type="password"  name='confirmPassword'placeholder='Confirm password'value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}  />
            </div>
            
            <button className='authBtn'>Update</button>
            </form>
         </div>
       </div>
       <Footer/>
    </>)}
    </>
  )
}

export default UpdatePassword

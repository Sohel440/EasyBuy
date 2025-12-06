import React, { useEffect, useState } from "react";
import "../UserStyles/Form.css";
import Navbar from "../components/Navbar";
import PageTitle from "../components/PageTitle";
import Footer from "../components/Footer";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { resetPasswordThunk } from "../features/user/userAsyncThunk";
import { toast } from "react-toastify";
import { removeError, removeSuccess } from "../features/user/user.silce";

const ResetPassword = () => {
    const {user ,success, loading , error} = useSelector(state=> state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const[password , setNewPassword] = useState("");
    const [confirmPassword , setConfirmPassword] = useState("");
    const {token} = useParams();

    console.log(token);

    const resetPasswordSubmit= (e)=>{
        e.preventDefault();
        const data ={
            password:password,
            confirmPassword:confirmPassword
        };
        console.log(data);
        dispatch(resetPasswordThunk({token:token , userData: data}))
        // const myForm = new FormData();
        // myForm.set("password", password);
        // myForm.set("confirmPassword", confirmPassword);

    }
    useEffect(()=>{
            if(error){
                toast.error(error, {position:'top-center', autoClose:3000});
                dispatch(removeError());
            }
        },[dispatch , error]);
    useEffect(()=>{
            if(success){
                toast.success('Password reset successful', {position:'top-center', autoClose:3000});
                dispatch(removeSuccess());
                navigate('/login')
            }
        },[dispatch , success]);

  return (
    <>
      {/* <Navbar /> */}
      <PageTitle title="Password Reset" />
      <div className="container form-container">
        <div className="form-content">
          <form
            action=""
            className="form"
            encType="multipart/form-data"
            onSubmit={resetPasswordSubmit}
          >
            <h2>Reset Password</h2>

            
            <div className="input-group">
              <input
                type="password"
                name="newPassword"
                placeholder="New password"
                value={password}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button className="authBtn">Update</button>
          </form>
        </div>
      </div>
      {/* <Footer /> */}
    </>
  );
};

export default ResetPassword;

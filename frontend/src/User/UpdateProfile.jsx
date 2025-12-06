import React, { useEffect, useState } from 'react'
import '../UserStyles/Form.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updateUserThunk } from '../features/user/userAsyncThunk';
import { removeErrors } from '../features/products/product.slice';
import { removeSuccess } from '../features/user/user.silce';
const UpdateProfile = () => {
    const [name , setName] = useState("");
    const [email, setEmail] = useState("");;
    const [avatar,setAvatar] = useState("");
    const [avatarPreview,setAvatarPreview] = useState("/images/profile.png");

    const {user , error , success , message , loading} = useSelector(state=>state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const ProfileImageUpdate= (e)=>{
        const reader = new FileReader();
        reader.onload=()=>{
            if(reader.readyState === 2){
                setAvatarPreview(reader.result);
                setAvatar(reader.result);
            }
        }
        reader.onerror= (error)=>{
            toast.error('Error reading file')
        }
        reader.readAsDataURL(e.target.files[0]);
        
    }
    console.log(name , email , avatar);
    const updateSubmit =  (e)=>{
        e.preventDefault();
        const myForm = new FormData();
        myForm.set("name",name);
        myForm.set("email",email);
        myForm.set("avatar",avatar);
        dispatch(updateUserThunk(myForm));
       

    }
    useEffect(()=>{
        if(error){
          toast.error(error , {position:'top-center', autoClose:3000});
          dispatch(removeErrors())
        }
      },[error, dispatch])
    useEffect(()=>{
        if(success){
          toast.success(message , {position:'top-center', autoClose:3000});
          dispatch(removeSuccess());
          navigate("/profile")
        }
      },[success, dispatch])
    useEffect(()=>{
      if(user){
        setName(user?.name);
        setEmail(user?.email);
        setAvatarPreview(user?.avatar?.url);
      }
    },[user])
  return (
    <>
       <Navbar/>
       <div className='container update-container'>
         <div className="form-content">
            <form action="" className='form' encType='multipart/form-data' onSubmit={updateSubmit} >

            <h2>Update Profile</h2>
            <div className="input group avatar-group">
                <input type="file" className="file-input" accept='image/*'onChange={ProfileImageUpdate} />
                <img src= {avatarPreview}  alt="User Profile" className='avatar' />
            </div>
            <div className="input-group">
                <input type="text" value={name} name='name' onChange={(e)=>setName(e.target.value)}  />
            </div>
            <div className="input-group">
                <input type="email" name='email' value={email} onChange={(e)=> setEmail(e.target.value)}/>
            </div>
            <button className='authBtn'>Update</button>
            </form>
         </div>
       </div>
       <Footer/>
    </>
  )
}

export default UpdateProfile

import React, { useEffect, useState } from 'react'
import '../UserStyles/Form.css';
import { Link, useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { userRegister } from '../features/user/userAsyncThunk';
import { removeError } from '../features/user/user.silce';

const Register = () => {
    const [user ,setUser]  =useState({
        name :"",
        email:"",
        password:"",
    });
    const [avatar, setAvatar]  = useState("");
    const [avatarPreview , setAvatarPreview] = useState('./images/temp.jpg')
    const {name , email , password} = user;
    const {success , loading ,error} =  useSelector(state=> state.user);
     
    const dispatch = useDispatch();
    const navigate = useNavigate();


    const handleForm = (e)=>{
      if(e.target.name === 'avatar'){
        const render = new FileReader();
        render.onload=()=>{
          if(render.readyState === 2){
            setAvatarPreview(render.result);
            setAvatar(render.result);

          }
        }
        render.readAsDataURL(e.target.files[0]);
      }
     else  setUser({...user , [e.target.name]:e.target.value});
      
    }
    const registerSubmit =(e)=>{
      e.preventDefault();
      if(!name || !email ||!password){
        toast.error('please fill the all required fields!',
          {position:'top-center',autoClose:3000}
        );
        return;

      }
     const myform =  new FormData();
     myform.set('name',name);
     myform.set('email',email);
     myform.set('password',password);
     myform.set('avatar',avatar);
     console.log(myform.entries());
     for(let val of myform.entries()){
        console.log(val)
     }
     dispatch(userRegister(myform));

    }
    useEffect(()=>{
      if(error){
        toast.error(error, {position:'top-center', autoClose:3000});
        dispatch(removeError());
      }
        //toast.error(error, {position:'top-center', autoClose:3000});

      console.log("useeffect : ", error);
      
    },[dispatch,error])
    useEffect(()=>{
      if(success){
        toast.success("Registraion successful",{position:'top-center',autoClose:3000});
        dispatch(removeError());
        navigate('/login')
      }
      //console.log("useeffect : ", error);
      
    },[dispatch,success])
  return (
    <div className='flex justify-center  items-center h-screen'>
      <div className='form-content rounded-md'>
        <form action="" className='form ' onSubmit={registerSubmit} encType='application/json'>
            <h2 className=' font-bold text-2xl text-fuchsia-600!'>Sign up</h2>
            <div className='input-group'>
                <input type="text" name="name" id="" 
                value={name} onChange={handleForm}
                placeholder='Username'/>
            </div>
            <div className='input-group'>
                <input type="email" name="email" id="" 
                value={email} onChange={handleForm}
                placeholder='Email'/>
            </div>
            <div className='input-group'>
                <input type="password" name="password" id=""
                value={password} onChange={handleForm}
                placeholder='Password'/>
            </div>
            <div className='input-group avatar-group'>
                <input type="file" name="avatar"  onChange={handleForm}id="" className='file-input' accept='image/*'/>
                <img src= {avatarPreview} alt="Avatar peview" className='avatar' />
            </div>
            <button className='bg-pink-600 w-full text-white rounded hover:bg-pink-400 py-2!'>{loading? "Signing up" : "Sign up"}</button>
            <p className='form-links'>
                Already have an account ?<Link className='text-pink-600! font-bold' to="/login"> Sign in</Link> here
            </p>
        </form>
      </div>
    </div>
  )
}

export default Register

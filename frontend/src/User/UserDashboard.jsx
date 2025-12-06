import React from 'react'
import '../UserStyles/UserDashboard.css';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutForReact } from '../features/user/userAsyncThunk';
import { toast } from 'react-toastify';

const UserDashboard = ({user}) => {
    const {cartItem} = useSelector(state=>state.cart);
    const options=[
        {name: 'Orders', funcName:orders},
        {name: 'Account', funcName:profile},
        {name: `Cart(${cartItem.length})`, funcName:myCart , isCart:true},
        {name: 'logout', funcName:logout},

    ];
   // const {user} = useSelector(state=> state.user);
   
    const [toggle, setToggle] = useState(false);
    const dispatch = useDispatch();

    const navigate = useNavigate();

    function myCart(){
        navigate("/cart")
    }
    function orders(){
        navigate('/orders/user')
    }
    function profile(){
        navigate('/profile')
    }
    function logout(){
        dispatch(logoutForReact())
        .unwrap()
        .then(()=>{
            toast.success('Logout successful', {position:'top-center' , autoClose:3000})
        }).catch((error)=>{
            toast.success(error.message || 'Logut Failed', {position:'top-center' , autoClose:3000})
        })
    }

     if (user.role === "admin") {
       options.push({ name: "Admin Dashboard", funcName: adminDashboard });
       function adminDashboard() {
         navigate("/admin/dashboard");
       }
     }
  return (
    <>
    <div className ={`overlay ${toggle ? 'show':''}`}></div>
    <div className='dashboard-container'>
        <div className="profile-header">
            <img src= {user.avatar.url} className='profile-avatar' onClick={()=>setToggle(!toggle)} alt="" />
            <span className='profile-name'>{user?.name}</span>
        </div>
        { toggle && <div className="menu-options">
            {options.map((user)=>(
                <button key={user.name} onClick={user.funcName} className={`menu-option-btn ${user.isCart ?( (cartItem.length)?'cart-not-empty':""): ""}`}>
                    {user.name}
                </button>
            ))}
        </div>}
    </div>
    </>
  )
}

export default UserDashboard

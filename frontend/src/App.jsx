import React from 'react'
import Home from './pages/Home'
import { BrowserRouter as Router  , Route , Routes } from 'react-router-dom'
import Footer from './components/Footer'
import ProductDetails from './pages/ProductDetails'
import Products from './pages/Products'
import Register from './User/Register'
import Login from './User/Login'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { loadUser } from './features/user/userAsyncThunk'
import UserDashboard from './User/UserDashboard'
import Profile from './User/Profile'
import ProtectedRoutes from './components/ProtectedRoutes'
import UpdateProfile from './User/UpdateProfile'
import UpdatePassword from './User/UpdatePassword'
import ForgorPassword from './User/ForgorPassword'
import ResetPassword from './User/ResetPassword'
import Carts from './cart/Carts'
import Shipping from './cart/Shipping'
import OrderConfirm from './cart/OrderConfirm'
import Payment from './cart/Payment'
import PaymentSuccess from './cart/PaymentSuccess'
import MyOrders from './Orders/MyOrders'
import OrderDetails from './Orders/OrderDetails'
import Dashboard from './Admin/Dashboard'
import ProductList from './Admin/ProductList'
import CreateProduct from './Admin/CreateProduct'

const App = () => {
  const {isAuthenticated , user} = useSelector(state=>state.user);
  const dispatch = useDispatch();
  
  useEffect(()=>{
    if(isAuthenticated){
      dispatch(loadUser());;
    }
  },[dispatch, isAuthenticated]);

  return (
    <Router>
      <Routes>
        <Route path='/' element = {<Home/>} />
        <Route path='/product/:id'  element={<ProductDetails/>}/>
        <Route path='/products'  element={<Products/>}/>
        <Route path='/register'  element={<Register/>}/>
        <Route path='/login'  element={<Login/>}/>
        <Route path='/profile'  element ={ <ProtectedRoutes element={<Profile/>}/> }/>
        <Route path='/profile/update'  element ={ <ProtectedRoutes element={<UpdateProfile/>}/> }/>
        <Route path='/password/update'  element ={ <ProtectedRoutes element={<UpdatePassword/>}/> }/>
        <Route path='/password/forgot'  element ={<ForgorPassword/> }/>
        <Route path='/reset/:token'  element ={<ResetPassword/> }/>
        <Route path='/cart'  element ={<Carts/> }/>
        <Route path='/shipping'  element ={ <ProtectedRoutes element={<Shipping/>}/> }/>
        <Route path='/order/confirm'  element ={ <ProtectedRoutes element={<OrderConfirm/>}/> }/>
        <Route path='/process/payment'  element ={ <ProtectedRoutes element={<Payment/>}/> }/>
        <Route path='/paymentSuccess'  element ={ <ProtectedRoutes element={<PaymentSuccess/>}/> }/>
        <Route path='/orders/user'  element ={ <ProtectedRoutes element={<MyOrders/>}/> }/>
        <Route path='/order/:id'  element ={ <ProtectedRoutes element={<OrderDetails/>}/> }/>

        {/* admin routes  */}
        <Route path='/admin/dashboard'  element ={ <ProtectedRoutes element={<Dashboard/>} adminOnly = {true}/> }/>
        <Route path='/admin/products'  element ={ <ProtectedRoutes element={<ProductList/>} adminOnly = {true}/> }/>
        <Route path='/admin/products/create'  element ={ <ProtectedRoutes element={<CreateProduct/>} adminOnly = {true}/> }/>
        
      </Routes>
      {isAuthenticated && <UserDashboard user={user}/>}
    </Router>
  )
}

export default App

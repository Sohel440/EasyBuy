import React, { useEffect } from 'react'
import '../CartStyles/PaymentSuccess.css';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import PageTitle from '../components/PageTitle'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { createOrder } from '../features/order/orderAsynThunk';
import { removeErrors, removeSuccess } from '../features/order/order.slice';
import { clearCart } from '../features/cart/cart.slice';
import Loader from '../components/Loader';

const PaymentSuccess = () => {
    console.log(useLocation().search);
    const[searchParams] = useSearchParams();
    const reference = searchParams.get('reference');
    console.log(reference);
    const {loading , success , error} = useSelector(state=> state.order);

    const {cartItem , shipingInfo} = useSelector(state=> state.cart);
    const dispatch = useDispatch();
    
    useEffect(()=>{
      if(success){
        toast.success("Order placed", {position:'top-center', autoClose:3000});
        dispatch(removeSuccess());
        dispatch(clearCart());
      }
    },[success, dispatch])

    useEffect(()=>{
      if(error){
        toast.error( error, {position:'top-center', autoClose:3000});
        dispatch(removeErrors());
      }
    },[error, dispatch])

    useEffect(()=>{
      const createOrderData = async ()=>{
        try {
          const orderItem = JSON.parse(sessionStorage.getItem("orderItem"));
          if(!orderItem) return;

          const orderData = {
            shippingInfo: {
              address: shipingInfo.address,
              city: shipingInfo.city,
              state: shipingInfo.state,
              country: shipingInfo.country,
              pinCode: shipingInfo.pincode,
              phoneNumber: shipingInfo.phoneNumber,
            },
            orderItems: cartItem.map((item) => ({
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              image: item.image,
              product: item.product,
            })),
            paymentInfo: {
              id: reference,
              status: "succeeded",
            },
            itemPrice: orderItem.subtotal,
            taxPrice: orderItem.gst,
            shippingPrice: orderItem.shippingCharges,
            totalPrice: orderItem.total,
          };

          console.log("sending data is :  ", orderData);
          dispatch(createOrder(orderData));
        sessionStorage.removeItem('orderItem');

        } catch (error) {
          console.log("order creation error : ", error);
          toast.error("Order creation error", {
            position: "top-center",
            autoClose: 3000,
          });
        }
      }
      createOrderData();
    },[])

  return (
    <>

   { loading ? (<Loader/>) : (
    <>
    <PageTitle title={"Payment status"}/>
    <Navbar/>
    <div className='payment-success-container'>
      <div className="success-icon">
        <div className="checkmark"></div>
      </div>
      <h1>Order confirm</h1>
      <p>Your payment was successful. reference Id <strong>{reference}</strong></p>
      <Link to={"/orders/user"} className='explore-btn'>View Orders</Link>
    </div>
    <Footer/>
    </>)}
    </>
  )
}

export default PaymentSuccess

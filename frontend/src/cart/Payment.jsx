import React from 'react'
import '../CartStyles/Payment.css';
import { Link, useNavigate } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import Navbar from '../components/Navbar';
import CheckoutPath from './CheckoutPath';
import Footer from '../components/Footer';
import axios from 'axios';
import { useSelector } from 'react-redux';


const Payment = () => {
    const paymentDetails= JSON.parse(sessionStorage.getItem('orderItem'));
    console.log(paymentDetails['total']);
    const {user} = useSelector(state=> state.user);
    const {shipingInfo} = useSelector(state=> state.cart);
    const navigate = useNavigate();

    const completePayment = async (amount)=>{
      console.log(amount);
      const {data:keyData} = await axios.get("/api/v1/getkey", {withCredentials:true});
      // console.log(keyData)
      const {key} = keyData;
      // console.log(key)
      const {data:orderData} =await axios.post("/api/v1/payment/process", {amount});
      // console.log(orderData)
      const {order} = orderData;
      // console.log(order)


      try {
        const options = {
          key: key,
          amount: amount,
          currency: "INR",
          name: "Sohel Mollick",
          description: "Ecommerce website payment Transaction",
          order_id: order.id,

          handler: async function (response) {
            const { data } = await axios.post("/api/v1/paymentVerification", {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (data.success) {
              navigate(`/paymentSuccess?reference=${data.reference}`);
            } else {
              alert("Payment verification failed");
            }
          },

          prefill: {
            name: user.name,
            email: user.email,
            contact: shipingInfo.phoneNumber,
          },

          theme: { color: "#3399cc" },
        };

  
        const rzp = new Razorpay(options);
        rzp.open();
      } catch (error) {
        console.log(error);
      }
    }
  return (
    <>
    <PageTitle title={"payment processing"}/>
    <Navbar/>
    <CheckoutPath activePath={2}/>
    <div className='payment-container'>
      <Link className='payment-go-back' to={"/order/confirm"}>Go back</Link>
      <button className='payment-btn' onClick={()=> completePayment(paymentDetails?.total)}>Pay ({paymentDetails?.total})/-</button>
    </div>
    <Footer/>
    </>
  )
}

export default Payment

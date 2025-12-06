import React from 'react'
import '../CartStyles/OrderConfirm.css';
import { useSelector } from 'react-redux';
import PageTitle from '../components/PageTitle';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CheckoutPath from './CheckoutPath';
import { useNavigate } from 'react-router-dom';

const OrderConfirm = () => {
    const {user} = useSelector(state=> state.user);
    const {shipingInfo,cartItem} = useSelector (state=> state.cart);
    const subtotal = cartItem.reduce((sum , item)=>  sum += item.price * item.quantity,0) ;
    const shippingCharges = subtotal > 500 ? 0 : 50;
    const gst = 0.18 * subtotal;
    const total = subtotal + shippingCharges + gst;
    const navigate = useNavigate();
    const proceedToPayment  =()=>{
        const data ={
            subtotal,
            shippingCharges,
            gst,
            total,
        }
        sessionStorage.setItem('orderItem', JSON.stringify(data));
        navigate("/process/payment");
    }
  return (
    <>
    <PageTitle title={"order confirm"}/>
    <Navbar/>
    <CheckoutPath activePath= {1}/>
    <div className="confirm-container">
      <h1 className="confirm-header">Order Confirmation</h1>
      <div className="confirm-table-container">
        <table className="confirm-table">
          <caption className="">Shipping details</caption>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{user.name}</td>
              <td>{shipingInfo.phoneNumber}</td>
              <td>
                {shipingInfo.address}-{shipingInfo.state}-{shipingInfo.country}
              </td>
            </tr>
          </tbody>
        </table>

        <table className="confirm-table cart-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>price</th>
              <th>Quantity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {cartItem.map((item) => (
              <tr key={item.product}>
                <td><img className='product-image' src="" alt={item.name} /></td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.quantity}</td>
                <td>{item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>

        </table>

        <table className="confirm-table">
            <caption>Order summary</caption>
            <thead>
                <tr>
                    <th>Subtotal</th>
                    <th>Shipping Charges</th>
                    <th>Gst</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{subtotal}/-</td>
                    <td>{shippingCharges}/-</td>
                    <td>{gst}/-</td>
                    <td>{total}/-</td>
                </tr>
            </tbody>
        </table>
      </div>
      <button className='proceed-button' onClick={proceedToPayment}>Proceed to payment</button>
    </div>
    <Footer/>
    </>
  );
}

export default OrderConfirm

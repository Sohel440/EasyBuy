import React from 'react'
import PageTitle from '../components/PageTitle'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../CartStyles/Cart.css'
import CartItem from './CartItem'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

const Carts = () => {
  const {cartItem  , loading , error} = useSelector(state=>state.cart);
    const subtotal = cartItem.reduce((add,i)=>add += i.price * i.quantity, 0);
    const tax = subtotal * (0.18);
    const shipping = subtotal> 500?0: 50;
    const total = subtotal + tax+ shipping;
    const navigate = useNavigate();
    const checkOutHandler =()=>{
      navigate(`/login?redirect=/shipping`)
    }


  return (
    <>
      <PageTitle title={"Your cart"}/>
      <Navbar/>
    {cartItem.length ===0 ? (
      
      <div className='empty-cart-container'>
        <p className='empty-cart-message'>Your cart is empty</p>
        <Link to ="/products"className  = "viewProducts">View Products</Link>
      </div>
    ): ( <div>
    
      <div className='cart-page'>
        <div className="cart-items">
          <div className="cart-items-heading">Your cart</div>
          <div className="cart-table">
            <div className="cart-table-header">
              <div className="header-product">Product</div>
              <div className="header-quantity">Quantity</div>
              <div className="header-total">Item Total</div>
              <div className="header-action">Actions</div>
            </div>

            {/* cart item */}
            {cartItem.map((item)=>{
              return(
                <CartItem key={item.name|| item} product = {item}/>
              )
            })}
          </div>
        </div>

        {/* price summary */}
        <div className="price-summary">
          <h3 className='price-summary-haeding'>Price summary</h3>
          <div className="summary-item">
            <p className="summary-label">
              Subtotal: 
            </p>
            <p className="summary-value">
              {subtotal}/- 
            </p>
          </div>

          <div className="summary-item">
            <p className="summary-label">
              Tax (18%): 
            </p>
            <p className="summary-value">
              {tax}/- 
            </p>
          </div>
          <div className="summary-item">
            <p className="summary-label">
              Shipping : 
            </p>
            <p className="summary-value">
              {shipping}/- 
            </p>
          </div>
          <div className="summary-total">
            <p className="total-label">
              Total : 
            </p>
            <p className="total-value">
              {total}/- 
            </p>
          </div>
          <button className='checkout-btn' onClick={checkOutHandler}>Procced to checkout</button>
        </div>
      </div>
    
    </div>)
    }
      <Footer/>
     
    </>
  
  )
}

export default Carts

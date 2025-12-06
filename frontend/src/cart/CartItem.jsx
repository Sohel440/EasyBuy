import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { addItemsTocartThunk } from "../features/cart/cartAsyncThunk";
import { removeError, removeItemFromCart, removeMessage } from "../features/cart/cart.slice";
import { removeErrors } from "../features/products/product.slice";

const CartItem = ({product}) => {
  const {success , loading , error , message ,cartItem} = useSelector(state=>state.cart);

  const [quantity , setQuantity] = useState(product?.quantity );
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const decreaseQuantity = ()=>{
      if(quantity <= 1){
        toast.error("Quantity can not less than one", {position:'top-center',autoClose:3000});
        dispatch(removeError());
        return
      }
      
      setQuantity(prev => prev -1)
    }
    const increaseQuantity = ()=>{
      if(product?.stock <= quantity){
        toast.error("Can not excced available stock!", {position:'top-center',autoClose:3000});
        dispatch(removeErrors());
        return
      }
      
      setQuantity(prev => prev + 1)
    }  
    
    const handleUpdate = ()=>{
      if(loading) return ;
      if (quantity != product.quantity) {
        dispatch(addItemsTocartThunk({ id: product.product, quantity }));
      }

    }
    useEffect(()=>{
      if(error){
        toast.error(error, {position:'top-center',autoClose:3000});
        dispatch(removeError());
      }
    },[dispatch, error]);

    useEffect(()=>{
      if(success){
        toast.success(message, {position:'top-center',autoClose:3000});
        dispatch(removeMessage());
      }
    },[dispatch, success, message]);


    const handleRemove=()=>{
      if(loading) return;
      dispatch(removeItemFromCart(product.product));
      toast.success(`${product.name} removed successfuly!`, {position:'top-center',autoClose:3000});
    }
  return (
    <div className="cart-item">
      <div className="item-info">
        <img src= {product.image} alt="Product" className="item-image" />
        <div className="item-details">
          <h3 className="item-name">{product?.name}</h3>
          <p className="item-price">
            <strong>Price: </strong>{(product?.price * product.quantity).toFixed(2)}/-
          </p>
          <p className="item-price">
            <strong>Quantity: </strong>{product?.quantity}
          </p>
        </div>
      </div>

      <div className="quantity-controls">
        <button className="quantity-button decrease-btn" onClick={decreaseQuantity}>-</button>
        <input
          type="number"
          value={quantity}
          className="quantity-input"
          readOnly
          min="1"
          onChange={(e)=>setQuantity(e.target.value)}
        />
        <button className="quantity-button decrease-btn"  onClick={increaseQuantity}>+</button>
      </div>

      <div className="item-total">
        <span className="item-total-price">{product.price}.00/-</span>
      </div>

      <div className="item-actions">
        <button className="update-item-btn" onClick={handleUpdate} disabled={loading || product.quantity === quantity}>{loading ? "Updating" :"Update"}</button>
        <button className="remove-item-btn" onClick={handleRemove}>Remove</button>
      </div>
    </div>
  );
};

export default CartItem;

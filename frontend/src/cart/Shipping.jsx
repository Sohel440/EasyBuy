import React, { useEffect, useState } from "react";
import PageTitle from "../components/PageTitle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../CartStyles/Shipping.css";
import CheckoutPath from "./CheckoutPath";
import { useDispatch, useSelector } from "react-redux";
import {Country , State ,City} from 'country-state-city'
import {toast} from 'react-toastify';
import {saveShingInfo} from '../features/cart/cart.slice'
import { useNavigate } from "react-router-dom";
const Shipping = () => {
  const {shipingInfo} = useSelector(state=>state.cart);
  const dispatch = useDispatch();
  console.log(Country.getAllCountries());

  const [address,setAddress] = useState(shipingInfo?.address || "");
  const [pincode,setPincode] = useState(shipingInfo?.pincode ||"");
  const [phoneNumber,setPhoneNumber] = useState(shipingInfo?.phoneNumber ||"");
  const [country,setCountry] = useState(shipingInfo?.country ||"");
  const [state,setState] = useState(shipingInfo?.state ||"");
  const [city,setCity] = useState(shipingInfo?.city ||"");
  console.log(address,pincode,phoneNumber,country,state,city);
  const navigate = useNavigate();
  console.log(shipingInfo)
  const shippingInfoSubmit=(e)=>{
    e.preventDefault();
    if(phoneNumber.length !== 10){
      toast.error("Invalid phone Number!", {position:'top-center', autoClose:3000});
      return;
    }
    dispatch(saveShingInfo({address,pincode,phoneNumber,country,state,city}));
    navigate("/order/confirm")
  }

  
  return (
    <>
      <PageTitle title={"Shipping details"} />
      <Navbar />
      <CheckoutPath activePath={0}/>
      <div className="shipping-form-container">
        <h1 className="shipping-form-header">Shipping Details</h1>
        <form className="shipping-form" onSubmit={shippingInfoSubmit}>
          <div className="shipping-section">
            <div className="shipping-form-group">
              <label htmlFor="address">Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={address}
                onChange={(e)=>setAddress(e.target.value)}
                placeholder="Enter your address"
              />
            </div>
            <div className="shipping-form-group">
              <label htmlFor="pincode">Pincode</label>
              <input
                type="number"
                id="pincode"
                name="pincode"
                value={pincode}
                onChange={(e)=>setPincode(e.target.value)}
                placeholder="Enter your pincode"
              />
            </div>
            <div className="shipping-form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={phoneNumber}
                onChange={(e)=>setPhoneNumber(e.target.value)}
                placeholder="Enter your phone number"
              />
            </div>
          </div>
          <div className="shipping-section">
            <div className="shipping-form-group">
              <label htmlFor="country">Country</label>
              <select type="text" name="country"  value={country}
                onChange={(e)=>{
                  setCountry(e.target.value)
                  setState("");
                  setCity("");
                  }} id="country">
                <option value="">Select a country</option>
                {Country&& Country.getAllCountries().map((cn)=>(
                <option value={cn.isoCode} key={cn.name}>{cn.name}</option>
                ))}               
              </select>
            </div>
            {country && <div className="shipping-form-group">
              <label htmlFor="state">State</label>
              <select type="text" value={state}
                onChange={(e)=>{
                  setState(e.target.value)
                  setCity("");
                }} name="state" id="state">
                <option value="">Select a state</option>
                {State && State.getStatesOfCountry(country).map((cn)=>(
                <option value={cn.isoCode} key={cn.isoCode}>{cn.name}</option>
                ))} 
              </select>
            </div>}

            {state && <div className="shipping-form-group">
              <label htmlFor="city">City</label>
              <select type="text" value={city}
                onChange={(e)=>setCity(e.target.value)} name="city" id="city">
                <option value="">Select a city</option>
                
                { City && City.getCitiesOfState(country, state).map((cn)=>(
                <option value={cn.isoCode} key={cn.isoCode}>{cn.name}</option>
                ))} 
              </select>
            </div>}
          </div>
          <button className="shipping-submit-btn">Continue</button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Shipping;

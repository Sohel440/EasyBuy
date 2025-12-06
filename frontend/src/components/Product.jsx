import React, { useState } from "react";
import "../componentStyles/Product.css";
import { Link } from 'react-router-dom'
import Rating from "./Rating";

const Product = ({product}) => {
    const [rating , setRating] = useState(0);
    const handleRatingChange = (newRating)=>{
      setRating(rating);
      console.log(`Rating changed to: ${newRating}`);

    }
  return (
    <Link to={`/product/${product._id}`} className="product_id">
      <div className="product-card">
        <img src={product.image[0].url} alt="Product image" />
        <div className="product-details">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-price text-[#d81b60]">
            <span className="font-bold">Price - </span>
            {product.price}/-
          </p>
          <div className="rating_container">
            <Rating 
            value={product.ratings}
             onRatingChange ={handleRatingChange}
             disabled={true}
             />
          </div>
          <span className="text-yellow-500">
           ( {product.numOfReviews} {Number(product.numOfReviews) <= 1 ? "Review": "Reviews"})
          </span>
          <button className="add-to-cart">Add To Cart</button>
        </div>
      </div>
    </Link>
  );
};

export default Product;

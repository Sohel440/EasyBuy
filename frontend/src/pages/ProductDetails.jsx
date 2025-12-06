import React, { useEffect, useState } from "react";
import PageTitle from "../components/PageTitle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../pageStyles/ProductDetails.css";
import Rating from "../components/Rating";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  createReviewThunk,
  getproductDetails,
} from "../features/products/productAsyncThunk";
import {
  removeErrors,
  removeSuccess,
} from "../features/products/product.slice";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import { addItemsTocartThunk } from "../features/cart/cartAsyncThunk";
import { removeError, removeMessage } from "../features/cart/cart.slice";

const ProductDetails = () => {
  const [userRating, setUserRaing] = useState(0);
  const [qauantity, setQuantity] = useState(1);

  const [comment, setComment] = useState("");

  const { product, error, loading, reviewLoading, reviewSuccess } = useSelector(
    (state) => state.product
  );

  const [selectedImage , setSelectedImage] = useState(product.image[0].url);
  const {
    loading: cartloading,
    error: carterror,
    success,
    message,
    cartItem,
  } = useSelector((state) => state.cart);

  const handleRatingChange = (newRating) => {
    setUserRaing(newRating);
    //   console/.log(`Rating changed to: ${newRating}`);
  };
  const params = useParams();
  const id = params.id;
  const dispatch = useDispatch();

  useEffect(() => {
    if (id) dispatch(getproductDetails(id));
    return () => {
      dispatch(removeErrors());
    };
  }, [dispatch, id]);
  // console.log(product);
  // console.log("reviews" ,product?.reviews)
  useEffect(() => {
    if (error) {
      toast.error(error, { position: "top-center", autoClose: 3000 });
      dispatch(removeErrors());
    }
    if (carterror) {
      toast.error(carterror, { position: "top-center", autoClose: 3000 });
      dispatch(removeError());
    }
  }, [error, carterror, dispatch]);

  useEffect(() => {
    if (success) {
      toast.success(message, { position: "top-center", autoClose: 3000 });
      dispatch(removeMessage());
    }
  }, [message, success, dispatch]);

  const decreaseQuantity = () => {
    if (qauantity <= 1) {
      toast.error("Quantity can not less than one", {
        position: "top-center",
        autoClose: 3000,
      });
      dispatch(removeErrors());
      return;
    }

    setQuantity((prev) => prev - 1);
  };
  const increaseQuantity = () => {
    if (product?.stock <= qauantity) {
      toast.error("Can not excced available stock!", {
        position: "top-center",
        autoClose: 3000,
      });
      dispatch(removeErrors());
      return;
    }

    setQuantity((prev) => prev + 1);
  };
  const addItemsTocart = (id) => {
    console.log(qauantity);

    dispatch(addItemsTocartThunk({ id, quantity: qauantity }));
  };

  console.log(comment, userRating, reviewLoading, reviewSuccess);
  useEffect(() => {
    if (reviewSuccess) {
      toast.success("Rating Added successfully", {
        position: "top-center",
        autoClose: 3000,
      });
      setUserRaing(0);
      setComment("");
      dispatch(removeSuccess());
      dispatch(getproductDetails(id));
    }
  }, [dispatch, reviewSuccess]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (userRating === 0) {
      toast.error("Please select a rating", {
        position: "top-center",
        autoClose: 3000,
      });
      return;
    }
    dispatch(createReviewThunk({ rating: userRating, comment, productId: id }));
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Loader />
        <Footer />
      </>
    );
  }
  if (error || !product) {
    return (
      <>
        <PageTitle title={"product details"} />
        <Navbar />
        <Loader />
        <Footer />
      </>
    );
  }
  return (
    <div>
      <PageTitle title={`${product.name} - Details`} />
      <Navbar />
      <div className="product-details-container">
        <div className="product-detail-container">
          <div className="product-image-container">
            <img
              src={selectedImage}
              alt={product.name}
              className="product-detail-image"
            /> 
            <div className="product-thumbnails">
               {
                product.image.map((img, index)=>(

                  <img key={index} src= {img.url} onClick={()=>setSelectedImage(img.url)}  alt="" className="thumbnail-image" />
                ))
               }
            </div>
          </div>
          <div className="product-info">
            <h2>{product.name}</h2>
            <p className="product-description">{product.description}</p>
            <p className="product-price">Price : {product.price}</p>
            <div className="product-rating">
              <Rating value={product.ratings} disabled={true} />
              <span className="">({product.numOfReviews} Reviews)</span>
            </div>
            <div className="stock-status">
              <span className={product.stock > 1 ? "in-stock" : "out-of-stock"}>
                {product.stock > 0
                  ? `In stock (${product.stock} available)`
                  : "Out of stock"}
              </span>
            </div>

            {product.stock > 0 && (
              <>
                <div className="quantity-controls">
                  <span className="quantity-label"> Quantity: </span>
                  <button
                    onClick={decreaseQuantity}
                    className="quantity-button"
                  >
                    -
                  </button>
                  <input
                    type="text"
                    value={qauantity}
                    name=""
                    readOnly
                    className="quantity-value"
                    id=""
                  />
                  <button
                    onClick={increaseQuantity}
                    className="quantity-button"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => addItemsTocart(id)}
                  disabled={cartloading}
                  className="add-to-cart-btn !bg-pink-600 !text-white !border-0"
                >
                  {cartloading ? "Adding.." : "Add to cart"}
                </button>
              </>
            )}

            <form
              action=""
              className="review-form"
              onSubmit={handleReviewSubmit}
            >
              <h3>Write a review</h3>
              <Rating
                value={0}
                disabled={false}
                onRatingChange={handleRatingChange}
              />
              <textarea
                required
                name=""
                className="review-input"
                placeholder="Write your review here..."
                id=""
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              ></textarea>
              <button className="submit-review-btn ">Submit</button>
            </form>
          </div>
        </div>

        <div className="reviews-container">
          <h3>Customer Review</h3>
          {product.reviews.length > 0 ? (
            <div className="reviews-section">
              {product.reviews.map((review, index) => (
                <div key={index} className="review-item">
                  <div className="review-header">
                    <Rating value={review.rating} disabled={true} />
                    <p className="review-comment">{review?.comment}</p>
                    <p className="review-name">By : {review?.name}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-reviews">
              No review yet, Be the first to review this product
            </p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetails;

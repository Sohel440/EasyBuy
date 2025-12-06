import React, { useEffect } from "react";
import Footer from "../components/Footer";
import "../pageStyles/Home.css";
import Navbar from "../components/Navbar";
import ImageSlider from "../components/ImageSlider";
import Product from "../components/Product";
import PageTitle from "../components/PageTitle";
import { useDispatch, useSelector } from "react-redux";
import { getProduct } from "../features/products/productAsyncThunk";
import Loader from "../components/Loader";
import { toast } from "react-toastify";
import { removeErrors } from "../features/products/product.slice";

// const products =  [
//         {
//             "_id": "68f8ebbcb4388b8cae666f06",
//             "name": "product1",
//             "description": "Mobile description 1",
//             "price": 1200,
//             "ratings": 4,
//             "image": [
//                 {
//                     "public_id": "this test id1",
//                     "url": "this is not url1",
//                     "_id": "68f8ebbcb4388b8cae666f07"
//                 }
//             ],
//             "category": "glass",
//             "stock": 10,
//             "numOfReviews": 1,
//             "user": "68f7b24c22456931148d6ad3",
//             "reviews": [
//                 {
//                     "user": "68f7b2b522456931148d6ad5",
//                     "name": "SOHEL MOLLICK",
//                     "rating": 4,
//                     "comment": "Value for money!",
//                     "_id": "6902f620b99a306a04c2bd5c"
//                 }
//             ],
//             "createdAt": "2025-10-22T14:35:40.212Z",
//             "updatedAt": "2025-11-01T17:12:01.753Z",
//             "__v": 2
//         },
//         {
//             "_id": "68f8ebd8b4388b8cae666f0a",
//             "name": "product2",
//             "description": "Mobile description 2",
//             "price": 1200,
//             "ratings": 3.2,
//             "image": [
//                 {
//                     "public_id": "this test id2",
//                     "url": "this is not url2",
//                     "_id": "68f8ebd8b4388b8cae666f0b"
//                 }
//             ],
//             "category": "Mobile",
//             "stock": 1,
//             "numOfReviews": 0,
//             "user": "68f7b24c22456931148d6ad3",
//             "reviews": [],
//             "createdAt": "2025-10-22T14:36:08.469Z",
//             "updatedAt": "2025-10-22T14:36:08.469Z",
//             "__v": 0
//         }
//     ]
export default function Home() {
  const {products ,error, productCount , loading} = useSelector(state=> state.product);
  console.log(products, productCount, loading);
  const dispatch =useDispatch();

  useEffect(()=>{
    dispatch(getProduct({keyword:""}));

  },[dispatch])
  // let lg = true;

  useEffect(()=>{
    if(error){
      toast.error(error.message , {position:'top-center', autoClose:3000});
      dispatch(removeErrors())
    }
  },[error, dispatch])
  return (
    <>
      

      { loading ? <Loader/> : 
      
      ( <>
      <PageTitle title = "Home - EasyBuy"/>
      <Navbar />
      <ImageSlider/>
      <div className="home-container">
        <h2 className="home-heading">Trending Now</h2>
        <div className="home-product-container">
         {products .map((product, index)=>(
            <Product product = {product} key={index}/>
         ))}
        </div>
      </div>
      <Footer />
      </>)
       }
    </>
  );
}

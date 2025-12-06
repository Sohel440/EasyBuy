import asyncHandler from "../middlewares/handleAsyncError.js";
import Product from "../models/product.model.js"
import { apiFunctionality } from "../utils/apiFunctionality.js";
import { handleError } from "../utils/handleError.js";
import {v2 as cloudinary} from 'cloudinary'

const getAllProducts = asyncHandler(async (req, res, next) => {
  // console.log(req.query);
  const resultPerPage = 3;
  const apiFunction = new apiFunctionality(Product.find(), req.query)
    .search()
    .filter()
    //.pagination(resultPerPage);
  // get filter query before pagination


  const filterQuery = apiFunction.query.clone();
  const productCount = await filterQuery.countDocuments();
  //   console.log(productCount);
  //   cal culate total page


  const totalPages = Math.ceil(productCount / resultPerPage);

  const page = Number(req.query.page) || 1;
  console.log(page, totalPages, productCount);

  if (page > totalPages && productCount > 0) {
    return next(new handleError("This page not exist ", 404));
  }
  // apply pagination
  apiFunction.pagination(resultPerPage);
  
  // console.log(apiFunction)
  const products = await apiFunction.query;

  if(!products || products.length===0){
      return next(new handleError("Product not found" , 404))
  };
  res.status(200).json({
    message: "All products",
    success: true,
    products,
    productCount,
    resultPerPage,
    totalPages,
    currentPage : page,
  });
});

// const getAllProducts = asyncHandler(async(req,res,next)=>{
//     const resultPerPage = 3;

//     const apiFunction = new apiFunctionality(Product.find(), req.query)
//     .search()
//     .filter()
//     // .pagination(resultPerPage);
//     // const filterQuery = await apiFunction.query.clone();
//   const filterQuery = apiFunction.query.clone();
//   const productCount = await filterQuery.countDocuments();
//   const totalPages  = Math.ceil(productCount/resultPerPage);
  
//   const page = Number(req.query.page) || 1;
//   if(page > totalPages && productCount>0){
//     return next(new handleError("Product not found", 404));
//   }

//   apiFunction.pagination(resultPerPage);
//   const product = await apiFunction.query;

// //   consol//e.log(apiFunction)

//     // let product = await Product.find();
//     return res.status(200).json({
//         success:true,
//         message:"All data fetched",
//         product,
//         resultPerPage,
//         productCount,
//         totalPages,
//         currentPage:page,
//     })

// })



const createProducts = asyncHandler (async(req, res , next)=>{
    // console.log(req.body);
    let image= [];
    if(typeof req.body.image === 'String'){
        image.push(req.body.image)
    }else{
        image = req.body.image;
    }
    const imageLink =[];
    for(let i = 0 ; i  < image.length ; i++){
        const result = await cloudinary.uploader.upload(image[i],{
            folder:'products'
        });
        imageLink.push({
            public_id: result.public_id,
            url:result.secure_url
        });
    }
    console.log(imageLink);

    req.body.image = imageLink;
    req.body.user = req.user.id; // here you pass the user id who have created the product 

    const product = await Product.create(req.body);
    return res.status(201).json({
        success:true,
        message:"Product created successfully",
        product,
    })
})


const updateProduct = asyncHandler (async (req, res , next)=>{
    // console.log(req.params.id);

     let product = await Product.findById(req.params.id);
    let images =[];
    if(typeof req.body.image === 'String'){
        images.push(req.body.image);
    }else{
        images = req.body.image
    }
    if(images.length >0){
        for(let i = 0 ; i < product.image.length ; i++){
           await cloudinary.uploader.destroy(product.image[i].public_id);
        }

        // upload new images

        const imageLinks=[];
        for(let i = 0 ;i < images.length;i++){
            const result = await cloudinary.uploader.upload(images[i],{
                folder:'products'
            });
            imageLinks.push({
                public_id:result.public_id,
                url:result.secure_url
            });
        }
        req.body.image = imageLinks

    }

     product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new:true,
            runValidators:true
        }
    );
    //  console.log(product);
    if(!product){
        return next(new handleError("Product not found" , 404))
    };

    return res.status(200).json({
        success:true,
        message:"Product updated successfully",
        product,
    })
})
const  deleteProduct= asyncHandler (async (req, res , next)=>{
    // console.log(req.params.id);
    let product = await Product.findByIdAndDelete(
        req.params.id
    );
     // console.log(product);
    if(!product){
        return next(new handleError("Product not found" , 404))
    };

    return res.status(200).json({
        success:true,
        message:"Product deleted successfully",
    })
})
const getSingleProducts  = asyncHandler (async (req,res , next)=>{
      let product = await Product.findById(req.params.id);
    // console.log(product);
    if(!product){
       return next(new handleError("Product not found" , 404))
    };

    product = await Product.findById(
        req.params.id
    );

    return res.status(200).json({
        success:true,
        message:"Product fetch successfully",
        product,

    })
})


const createReviewForproduct   = asyncHandler (async (req,res , next)=>{
    const {rating , comment , productId} = req.body;
    const review ={
        user:req.user._id,
        name:req.user.name,
        rating: Number(rating),
        comment,
    }

    const product = await Product.findById(productId);
    const reviewExist =  product.reviews.find(review => review.user.toString() === req.user.id.toString());

    if(reviewExist){
        product.reviews.forEach((review) => {
          if (review.user.toString() === req.user.id.toString()){
             review.rating= rating;
             review.comment=comment;
          }
        });  
    }else{
        product.reviews.push(review);
        
    }
    product.numOfReviews =  product.reviews.length;
    let sum =0;
    product.reviews.forEach((review)=> sum += review.rating);
    product.ratings = (product.reviews.length)> 0 ? sum / product.reviews.length : 0;
    await product.save({validateBeforeSave:false});
    return res.status(201).json({
        success:true,
        messgae:"Rating successfully added",
        product,

    })
})
const getProductReviews   = asyncHandler (async (req,res , next)=>{
    // console.log(req.query);
    const  product = await Product.findById(req.query.id);
    if(!product){
        return next(new handleError("product  not found", 400));
    }

    res.status(200).json({
        success:true,
        reviews: product.reviews,
    })
})
const deleteReview  = asyncHandler (async (req,res , next)=>{
    
    const product = await Product.findById(req.query.productId);
    if(!product){
        return next(new handleError("Product not found", 400));
    }
    const reviews = product.reviews.filter((review)=> review._id.toString()!== req.query.id.toString());
    let sum =0;
    reviews.forEach(review => {
        sum += review.rating
    });
    const ratings = (reviews.length > 0)? sum / reviews.length: 0;
    const numOfReviews = reviews.length;

    await Product.findByIdAndUpdate(
      req.query.productId,
      {
        reviews,
        ratings,
        numOfReviews,
      },
      {
        new: true,
        runValidators:true,
      }
    );

    res.status(200).json({
        success:true,
        message:"Review deleted successfully",
    })
})


const getAdminProduct = asyncHandler(async (req, res , next)=>{
    const products = await Product.find();
    return res.status(200).json({
        success:true,
        products,
    })
})

export {
    getAllProducts,
    getSingleProducts,
    createProducts,
    updateProduct,
    deleteProduct,
    getAdminProduct,
    createReviewForproduct,
    getProductReviews,
    deleteReview


}
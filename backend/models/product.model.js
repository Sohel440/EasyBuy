import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "please enter the product name"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "please enter the product description"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "please enter the product price"],
      maxLength: [7, "please enter the product price"],
    },
    ratings: {
      type: Number,
      default: 0,
    },
    image: [
      {
        public_id: {
          type: String,
          required: true,
        },
        url: {
          type: String,
          required: true,
        },
      },
    ],

    category: {
      type: String,
      required: [true, "please enter the product Category"],
    },
    stock: {
      type: Number,
      required: [true, "please enter the product stick"],
      maxLength: [7, "please enter the product price"],
      default: 1,
    },
    numOfReviews: {
      type: Number,
      default: 0,
    },
    reviews: [
      {
        user:{
          type:mongoose.Schema.ObjectId,
          ref:"User",
          required:true,
        },
        name: {
          type: String,
          required: true,
        },
        rating:  {
          type: Number,
          required: true,
        },
        comment: {
          type: String,
          required: true,
        },
      },
    ],

    user:{
      type:mongoose.Schema.ObjectId,
      ref:"User",
      required:true,
    }

  },
  { timestamps: true }
);

const  Product = mongoose.model("Product", productSchema);
export default Product;

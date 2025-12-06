import asyncHandler from "../middlewares/handleAsyncError.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import User from "../models/user.model.js";
import { handleError } from "../utils/handleError.js";

// create new order
export const createNewOrder = asyncHandler(async (req, res, next) => {
  const {
    shippingInfo,
    orderItems,
    paymentInfo,
    itemPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  } = req.body;

  const order = await Order.create({
    shippingInfo,
    orderItems,
    paymentInfo,
    itemPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    paidAt:Date.now(),
    user:req.user._id,
  });
  res.status(201).json({
    success:true,
    message:"Order successful",
    order,

  })
});
// getting  single order
export const getSingleOrder = asyncHandler(async (req, res, next) => {
    const order = await Order.findById(req.params.id).populate("user" , "name  email");
    if(!order){
        return next(new handleError("No order found", 404));

    }
    res.status(200).json({
        success:true,
        order
    })
});
// getting all orders
export const allMyOrders = asyncHandler(async (req, res, next) => {
    const orders = await Order.find({user:req.user._id});
    res.status(200).json({
        success:true,
        orders,
    })
});

//Getting all products by admin
export const getAllOrdersByAdmin = asyncHandler(async(req,res,next)=>{
  const orders = await Order.find();

  let sum =0;
  orders.forEach(order=>{
    sum += (order.totalPrice);
  });

  res.status(200).json({
    success:true,
    orders,
    sum,
  })
})

// update order stastus


export const updateOrderStatus = asyncHandler(async(req,res,next)=>{
  const order = await Order.findById(req.params.id);

  if(!order){
    return next(new handleError("No order found",404));
  }

  if(order.orderStatus === "Delivered"){
    return next(new handleError("this order already delivered",404));
  }

  await Promise.all(order.orderItems.map(item=> updateQuantity(item.product,item.quantity)));
  order.orderStatus = req.body.status;

  if(order.orderStatus === "Delivered"){
    order.deliveredAt = Date.now();
  }
  await order.save({validateBeforeSave:false});

  res.status(200).json({
    success:true,
    order,
  })
})

async function updateQuantity(id , quantity) {
  const product = await Product.findById(id);
  if(!product){
    return next(new handleError("product not found", 404));
  }
  product.stock = product.stock-quantity;
  await product.save({validateBeforeSave:false});

}


// DELETE ORDER

export const deleteOrder = asyncHandler(async(req, res,next)=>{
  const order = await Order.findById(req.params.id);
  if(!order){ 
    return next(new handleError("order not found", 404));
  }
  
  if(order.orderStatus !== 'Delivered'){
    return next(new handleError("This order is under processing and can not be deleted!", 400));
  }
  await Order.deleteOne({_id:req.params.id});
  res.status(200).json({
    success:true,
    message:"Order deleted"
  })
});


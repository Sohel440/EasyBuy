import asyncHandler from "../middlewares/handleAsyncError.js";
import { instance } from "../server.js";
import crypto from 'crypto';

export const processPayment= asyncHandler(async(req, res ,next)=>{
    const options ={
        amount: Number(req.body.amount * 100),
        currency:'INR',
    }
    const order = await instance.orders.create(options);
    res.status(200).json({
        success:true,
        order
    });
});

export const sendApiKey= asyncHandler(async(req, res ,next)=>{
   
    res.status(200).json({
       key:process.env.RAZORPAY_API_KEY
    });
});

export const paymentVerification= asyncHandler(async(req, res ,next)=>{
    console.log(req.body)

    const {razorpay_payment_id, razorpay_order_id , razorpay_signature} = req.body;
    const body = razorpay_order_id +"|"+razorpay_payment_id;
    const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_API_SECRET_KEY).update(body.toString()).digest('hex');
    
    const isAuthenticate = expectedSignature === razorpay_signature;
    if (isAuthenticate) {
      res.status(200).json({
        success: true,
        message:"Payment verified successfully",
        reference:razorpay_payment_id
      });
    } else{
         res.status(400).json({
        success: false,
        message:"Payment verified Failed",
        reference:razorpay_payment_id
      });
    }
});

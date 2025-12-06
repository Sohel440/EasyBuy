import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config({path:"backend/config/.env"});

export const connectDb = async (req , res)=>{
  
        // console.log(process.env.MONGO_URI)
        await mongoose.connect(process.env.MONGO_URI,{
                dbName:"E-commerce"
        });
        console.log("mongoDB connection successful")
}
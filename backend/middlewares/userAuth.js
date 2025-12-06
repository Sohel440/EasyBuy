import jwt from "jsonwebtoken";
import { handleError } from "../utils/handleError.js";
import asyncHandler from "./handleAsyncError.js";
import User from "../models/user.model.js";

export const verifyUserAuth = asyncHandler (async(req, res , next)=>{
    const {token} = req.cookies;
    // console.log(token);
    if(!token){
        return next(new handleError("token not found / user not authenticated.", 401));
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
    // console.log(decode);
    req.user = await User.findById(decode.id);

    next();
})

export const roleBaseddAccess = (...role)=>{
    return (req,res,next)=>{
        // console.log(role)
        if(!role.includes(req.user?.role)){
            return next(new handleError(`Role - ${req.user.role} is not allowed to access`), 403);
        }
        next();
    }    
}
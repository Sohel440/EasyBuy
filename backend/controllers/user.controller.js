import asyncHandler from "../middlewares/handleAsyncError.js";
import User from "../models/user.model.js";
import { handleError } from "../utils/handleError.js";
import { sendToken } from "../utils/jwtToken.js";
import { sendEmail } from "../utils/sendEmail.js";
import crypto from 'crypto';
import {v2 as cloudinary} from 'cloudinary';


export const registerUser = asyncHandler(async(req,res, next)=>{
    const {name , email , password, role , avatar} =req.body;
    // console.log(name,email,password,role);
    const myCloud= await cloudinary.uploader.upload(avatar, {
        folder:`avatars`,
        width:150,
        crop:'scale'
    });

    const user = await User.create({
        name,
        email,
        password,
        role,
        avatar:{
            public_id:myCloud.public_id,
            url:myCloud.secure_url,
        },

    });
    sendToken(user, 201 , res);
});

export const loginUser = asyncHandler(async(req , res , next)=>{
    const {email, password} = req.body;
    if(!email || !password){
        return next(new handleError("Alfields required", 400));
    }

    const user = await User.findOne({email}).select("+password");
    if(!user){
        return next(new handleError("you are not register", 401));
    }
    console.log(await user.comparePassword(password))
    if(!await user.comparePassword(password)){
        return next(new handleError("Email or password not valid", 401));
    }
    sendToken(user, 200 , res);

})

export const logout = asyncHandler(async(req, res, next)=>{
    res.cookie('token', null, {
        expires: new Date(Date.now()),
        httpOnly: true
    })
    return res.status(200).json({
        success:true,
        message: "Successfully logged out"
    })
})

// forgot password 
export const  requestPasswordReset =  asyncHandler(async (req, res, next)=>{
    const {email} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return next(new handleError("User not exist", 400));
    }

    let resetToken;
    try {
        resetToken = user.generatePasswordResetToken();
        // console.log(resetToken);
        await user.save({validateBeforeSave:false})

    } catch (error) {
        return next(new handleError("Could not save reset token , plz try again later", 500));
    }

    const resetPasswordUrl = `${req.protocol}://${req.get('host')}/reset/${resetToken}`
    // console.log(resetPasswordUrl);
    const message = `use the following link to reset your password :${resetPasswordUrl} \n\n
    this link will expire in 30 minitues.\n\n if you din't request please ignore.
    `
    try {
        // send email
         await sendEmail({
            email:user.email,
            subject:"Password Reset Request",
            message: message,
         });

         return res.status(200).json({
            success:true,
            message:`Email is sent to ${user.email} successfully`
         });
         
    } catch (error) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save({validateBeforeSave:false})
        return next(new handleError("Email could't be sent , please try again later", 500));
    }

     
})

//reset password: 

export const resetpassword = asyncHandler(async(req, res , next)=>{
    console.log(req.params.token)
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
    // console.log(resetPasswordToken);
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire:{$gt:Date.now()}
    });

    if(!user){
        return  next(new handleError("Reset password expired or invalid ", 400));
    }
    const {password , confirmPassword} = req.body;
    if(password !== confirmPassword){
        return  next(new handleError("Password not match ", 400));
    }

    user.password = password;
    user.resetPasswordToken=undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    sendToken(user , 200 , res);
    
})

//GET USER PROFILE

export const getUserDetails =  asyncHandler(async(req, res, next)=>{
    const userId = req.user.id;
    const user = await User.findById(userId);
    if(!user){
        return next(new handleError("user is not Authenticated", 401));
    };
    return res.status(200).json({
        success:true,
        message: 'User profile getsuccessfully',
        user
    })
})

// UPDATE PASSWORD 

export const updatePassword =  asyncHandler(async(req, res, next)=>{
    const {oldPassword ,newPassword, confirmPassword} = req.body;
    const user = await User.findById(req.user.id).select("+password");
    const checkPasswordMatch = await user.comparePassword(oldPassword);
    if(!checkPasswordMatch){
        return next(new handleError("Old password is incorrect." ,400));
    }

    if(newPassword !== confirmPassword){
        return next(new handleError("Password does't match", 400));
    }

    user.password= newPassword;
    await user.save();
    sendToken(user , 200 ,res );
});

//UPDATING USER PROFILE

export const updateProfile  = asyncHandler(async(req, res, next)=>{
    const {name , email , avatar} = req.body;
    // const newAvatar = req.file;
    // console.log(newAvatar);
    let newAvatar;
    if(avatar !== ""){
        const user = await User.findById(req.user._id);
        const imageId = user .avatar?.public_id;
        await cloudinary.uploader.destroy(imageId);

         newAvatar = await cloudinary.uploader.upload(avatar, {
          folder: `avatars`,
          width: 150,
          crop: "scale",
        });
    }

    const updateUserProfile = {
        name,
        email,
        avatar:{
            public_id:newAvatar.public_id,
            url:newAvatar.secure_url,
        },
    };

    const user =await User.findByIdAndUpdate(req.user.id , updateUserProfile , {
        new:true,
        runValidators:true,
    });
    return res.status(200).json({
        success:true,
        message:"Profile Updated successfully",
        user,
    })
});

// GET ALL USER BY ADMIN

export const getUserList = asyncHandler(async(req, res ,next)=>{
    const users = await User.find();
    res.status(200).json({
        success:true,
        users,
    })
})
// GET SINGLE USER BY ADMIN

export const getSingleUser = asyncHandler(async(req, res ,next)=>{
    const user = await User.findById(req.params.id);
    if(!user){
        return next(new handleError("user not found", 404));
    }
    return res.status(200).json({
        success:true,
        user
    })
})

//ADMIN CHANGE THE USER ROLE
export const updateuserRole = asyncHandler(async(req, res ,next)=>{
    
    const {role} =req.body;
    console.log(req.body)
    const newUserData = {
        role
    }
    console.log(req.params.id)
    const user = await User.findByIdAndUpdate(req.params.id, newUserData, {
      new: true,
      runValidators:true
    });
    console.log(user);
    console.log(req.body)
    if(!user ){
        return next(new handleError("user does't exist", 400));

    }
    return res.status(201).json({
        success:true,
        user
    })
})
//ADMIN DELETE THE USER 
export const deleteUser = asyncHandler(async(req, res ,next)=>{
    
   const user = await User.findById(req.params.id);
   if(!user){
    return next(new handleError("user does't exist", 400));
   }
   await User.findByIdAndDelete(req.params.id);
   return res.status(200).json({
    success:true,
    message:"User successfully deleted"
   })
})

 
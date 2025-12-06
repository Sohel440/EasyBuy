import mongoose from "mongoose";
import validator from 'validator'
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto'



const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, "please enter your name"],
        maxLength:[25, "Invalid name. please enter a name with fewer than 25 character"],
        minLength:[3, "Invalid name. please enter a name with min  3 character"],
    },
    email:{
        type:String,
        required:[true, "Please enter your email"],
        unique:true,
        validate:[validator.isEmail , "Please enter valid email"],
        
    },
    password:{
        type:String,
        required:[true, "Please enter your password"],
        minLength:[8, "Invalid name. please enter a password with min  8 character"],
        select:false,
        // unique:true,
        // validate:[validator.isEmail , "Please enter valid email"],

    },
    avatar:{
        public_id : {
            type:String,
            required: true,
        },
        url:{
            type:String,
            required:true,
        }
    },
    role:{
        type:String,
        default:"user",

    },
    resetPasswordToken:{
        type:String
    },
    resetPasswordExpire:{
        type:Date,
    },



},{timestamps:true});

// password hashing
userSchema.pre("save", async function (next) {
    if(!this.isModified("password")) {
        return next();
    }
    this.password = await bcrypt.hash(this.password , 10);
});

userSchema.methods.comparePassword = async function (newPassword) {
    return await bcrypt.compare(newPassword , this.password);
}


userSchema.methods.getJWTToken =  function(){
    return jwt.sign({id:this._id}, process.env.JWT_SECRET_KEY, {
        expiresIn:'3d',
    })
}


userSchema.methods.generatePasswordResetToken = function(){
    const resetToken = crypto.randomBytes(20).toString('hex');
    this.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest('hex');
    this.resetPasswordExpire = Date.now()+30*60*1000
    return resetToken
}

const User = mongoose.model("User", userSchema);
export default User;

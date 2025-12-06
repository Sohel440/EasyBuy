export const sendToken = (user , statusCode , res)=>{
    const token = user.getJWTToken();

    //options
    // console.log(process.env.EXPIRE_COOKIE)
    const options = {
        expire:new Date(Date.now()+process.env.EXPIRE_COOKIE*24*60*60*1000),
        httpOnly:true,
    }

    return res
            .status(statusCode)
            .cookie("token",token , options)
            .json({
                success:true,
                user,
                token,
            });
}
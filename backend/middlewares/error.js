import { handleError } from "../utils/handleError.js";

export default (err , req , res , next)=>{
    
    err.statusCode = err.statusCode|| 500;
    err.message = err.message || "Internal error";

    if(err.name ==='CastError'){
        const message = `This is invalid resourses ${err.path}`
        err= new handleError(message , 404);
    }
    // duplicate key error mongo

    if (err.code === 11000) {
      const message = `This ${Object.keys(
        err.keyValue
      )} already register ,plaease login to continue`;
      err = new handleError(message, 400);
    }

    res.status( err.statusCode).json({
        success:false,
        message: err.message,
        // message: err.stack,
        // data:{}
    })
}
import express from 'express'
import product from './routes/product.route.js';
import { connectDb } from './config/db.js';
import handleErrorMiddleware from './middlewares/error.js'
import userRoutes from './routes/user.route.js'
import orderRoutes from './routes/order.route.js'
import paymentRoutes from './routes/payment.routes.js'
import cookieParser from 'cookie-parser';
// import cors from 'cors';
import dotenv from 'dotenv';

import fileUpload from 'express-fileupload';
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(fileUpload());

// app.use(cors({
//     origin:"http://localhost:5173",
//     credentials:true
// }));




app.use("/api/v1", product);
app.use("/api/v1/user" , userRoutes)
app.use("/api/v1",orderRoutes)
app.use("/api/v1",paymentRoutes)

app.use(handleErrorMiddleware)
dotenv.config({ path: "backend/config/.env" });
connectDb();


export default app;

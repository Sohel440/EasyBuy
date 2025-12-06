import app from "./app.js";
import dotenv from "dotenv";

// Load environment variables
dotenv.config({ path: "backend/config/.env" });
import{v2 as cloudinary} from 'cloudinary';
import Razorpay from "razorpay";

 cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
 })
// Handle uncaught exceptions (e.g., undefined variables)
process.on("uncaughtException", (err) => {
  console.log(`Error: ${err.message}`);
  console.log("Server is shutting down due to an uncaught exception.");
  process.exit(1);
});

const PORT = process.env.PORT || 3000;

export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret: process.env.RAZORPAY_API_SECRET_KEY,
});

// Start the server
const server = app.listen(PORT, () => {
  console.log(`Server is listening at port ${PORT}`);
});

// Handle unhandled promise rejections (e.g., DB connection failures)
process.on("unhandledRejection", (err) => {
  console.log(`Error: ${err.message}`);
  console.log("Server is shutting down due to an unhandled promise rejection.");

  server.close(() => {
    process.exit(1);
  });
});

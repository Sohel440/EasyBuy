import express from "express";
import { verifyUserAuth } from "../middlewares/userAuth.js";
import { paymentVerification, processPayment, sendApiKey } from "../controllers/payment.controller.js";
const router =express.Router();

router.route("/payment/process").post(verifyUserAuth , processPayment);
router.route("/getkey").get(verifyUserAuth , sendApiKey);
router.route("/paymentVerification").post(paymentVerification);


export default router;
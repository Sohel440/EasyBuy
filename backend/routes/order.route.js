import express from "express";
import { roleBaseddAccess, verifyUserAuth } from "../middlewares/userAuth.js";
import { allMyOrders, createNewOrder, deleteOrder, getAllOrdersByAdmin, getSingleOrder, updateOrderStatus } from "../controllers/order.controller.js";
const router = express.Router();

router.route("/new/order").post(verifyUserAuth , createNewOrder);
router.route("/order/:id")
    .get(verifyUserAuth ,getSingleOrder);
    

router.route("/admin/order/:id")
    .get(verifyUserAuth , roleBaseddAccess("admin"),getSingleOrder)
    .put(verifyUserAuth , roleBaseddAccess("admin"),updateOrderStatus)
    .delete(verifyUserAuth , roleBaseddAccess("admin"),deleteOrder)
    

router.route("/admin/orders")
    .get(verifyUserAuth , roleBaseddAccess("admin"),getAllOrdersByAdmin);
router.route("/orders/user")
    .get(verifyUserAuth ,allMyOrders);


export default router;


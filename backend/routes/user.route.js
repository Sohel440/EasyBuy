import express from "express";
import {
    deleteUser,
  getSingleUser,
  getUserDetails,
  getUserList,
  loginUser,
  logout,
  registerUser,
  requestPasswordReset,
  resetpassword,
  updatePassword,
  updateProfile,
  updateuserRole,
} from "../controllers/user.controller.js";
import { roleBaseddAccess, verifyUserAuth } from "../middlewares/userAuth.js";

const router = express.Router();
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(logout);
router.route("/password/forgot").post(requestPasswordReset);
router.route("/reset/:token").post(resetpassword);
router.route("/profile").get(verifyUserAuth, getUserDetails);
router.route("/password/update").post(verifyUserAuth, updatePassword);
router.route("/profile/update").post(verifyUserAuth, updateProfile);
router
  .route("/admin/users")
  .get(verifyUserAuth, roleBaseddAccess("admin"), getUserList);
router
  .route("/admin/user/:id")
  .get(verifyUserAuth, roleBaseddAccess("admin"), getSingleUser)
  .put(verifyUserAuth, roleBaseddAccess("admin"), updateuserRole)
  .delete(verifyUserAuth, roleBaseddAccess("admin"), deleteUser);

export default router;

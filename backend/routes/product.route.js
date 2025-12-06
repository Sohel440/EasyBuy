import express from "express";
import {
  createProducts,
  createReviewForproduct,
  deleteProduct,
  deleteReview,
  getAdminProduct,
  getAllProducts,
  getProductReviews,
  getSingleProducts,
  updateProduct,
} from "../controllers/product.controller.js";
import { roleBaseddAccess, verifyUserAuth } from "../middlewares/userAuth.js";
const router = express.Router();

router.route("/products")
      .get(getAllProducts);
    
router.route("/admin/products")
      .get(verifyUserAuth , roleBaseddAccess("admin"),getAdminProduct);

router.route("/admin/product/create").post(verifyUserAuth,roleBaseddAccess("admin"),createProducts);
router
  .route("/admin/product/:id")
  .put(verifyUserAuth,roleBaseddAccess("admin"),updateProduct)
  .delete(verifyUserAuth ,roleBaseddAccess("admin"),deleteProduct);

  router.route("/product/:id")
    .get(getSingleProducts)

  router.route("/review")
    .post(verifyUserAuth ,createReviewForproduct)
  router.route("/reviews")
  .get(getProductReviews)
  .delete(verifyUserAuth , deleteReview);


export default router;

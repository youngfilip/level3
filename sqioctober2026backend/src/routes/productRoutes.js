const express = require("express");
const productController = require("../controllers/productController");
const authMiddleware = require("../middleware/authMiddleware");
const {cloudinaryConfig } = require("../utils/cloudinary")
const { imageUploads } = require("../utils/multer");


const router = express.Router();

router.route('/createproduct').post(authMiddleware.protectRoute, cloudinaryConfig, imageUploads, productController.createNewProduct);

router.route("/getallproducts").get(authMiddleware.protectRoute, productController.getAllProducts);

router.route('/:id')
.get(authMiddleware.protectRoute, productController.getProductDetails)
.patch(authMiddleware.protectRoute, productController.updateProductDetails)
.delete(authMiddleware.protectRoute, productController.deleteProduct)




module.exports = router;
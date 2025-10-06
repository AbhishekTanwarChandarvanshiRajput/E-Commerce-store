const express = require('express');
const router = express.Router();
const productController = require("../controller/product.controller.js");
const authenticate = require("../middleware/authenticate.js");

// GET
router.get("/", authenticate, productController.getAllProducts);
router.get("/id/:id", authenticate, productController.findProductById);
router.delete("/:id", authenticate, productController.deleteProduct);
// POST
router.post("/create", authenticate, productController.createProduct);
router.post("/create/bulk", authenticate, productController.createMultipleProduct);

module.exports = router;

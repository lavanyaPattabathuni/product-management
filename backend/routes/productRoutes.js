// const express = require("express");
// const router = express.Router();
// const { getProducts, createProduct } = require("../controllers/productController");

// router.get("/", getProducts);
// router.post("/", createProduct);

// module.exports = router;











// import express from "express";
// import { createProduct, getProducts } from "../controllers/productController.js";

// const router = express.Router();

// router.post("/", createProduct);  // POST /api/products
// router.get("/", getProducts);     // GET /api/products

// export default router;









// import express from "express";
// import { getProducts, createProduct, updateProduct, deleteProduct } from "../controllers/productController.js";
// import { requireAuth } from "../middleware/auth.js";

// const router = express.Router();

// router.get("/", getProducts);                // public
// router.get("/:id", getProductById);         // optional
// router.post("/", requireAuth, createProduct);  // protected
// router.put("/:id", requireAuth, updateProduct); // protected
// router.delete("/:id", requireAuth, deleteProduct); // protected

// export default router;











import express from "express";
import { 
  getProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct, 
  getProductById 
} from "../controllers/productController.js";
import { requireAuth } from "../middleware/auth.js"; // ✅ protect some routes

const router = express.Router();

// @route   GET /api/products
// @desc    Get all products
// @access  Public
router.get("/", getProducts);

// @route   GET /api/products/:id
// @desc    Get single product by ID
// @access  Public
router.get("/:id", getProductById);

// @route   POST /api/products
// @desc    Create new product
// @access  Private
router.post("/", requireAuth, createProduct);

// @route   PUT /api/products/:id
// @desc    Update product
// @access  Private
router.put("/:id", requireAuth, updateProduct);

// @route   DELETE /api/products/:id
// @desc    Delete product
// @access  Private
router.delete("/:id", requireAuth, deleteProduct);

export default router;

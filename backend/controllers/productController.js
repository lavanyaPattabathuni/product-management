// const Product = require("../models/Product");

// // Get all products
// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch products" });
//   }
// };

// // Create a new product
// exports.createProduct = async (req, res) => {
//   try {
//     const { name, price, description, stock } = req.body;
//     const product = new Product({ name, price, description, stock });
//     await product.save();
//     res.status(201).json(product);
//   } catch (err) {
//     res.status(400).json({ error: "Failed to create product" });
//   }
// };




// import Product from "../models/Product.js";

// // @desc Add new product
// export const createProduct = async (req, res) => {
//   try {
//     const { name, price } = req.body;
//     const newProduct = new Product({ name, price });
//     await newProduct.save();
//     res.status(201).json(newProduct);
//   } catch (error) {
//     res.status(500).json({ message: "Error adding product", error });
//   }
// };

// // @desc Get all products
// export const getProducts = async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json(products);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching products", error });
//   }
// };















// // Get all products
// export const getProducts = async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json(products);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching products", error });
//   }
// };

// // Create product
// export const createProduct = async (req, res) => {
//   try {
//     const { name, price, description, category } = req.body;
//     const product = new Product({ name, price, description, category });
//     await product.save();
//     res.status(201).json(product);
//   } catch (error) {
//     res.status(500).json({ message: "Error creating product", error });
//   }
// };

// // Update product
// export const updateProduct = async (req, res) => {
//   try {
//     const { name, price, description, category } = req.body;
//     const updated = await Product.findByIdAndUpdate(
//       req.params.id,
//       { name, price, description, category },
//       { new: true }
//     );
//     if (!updated) return res.status(404).json({ message: "Product not found" });
//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ message: "Error updating product", error });
//   }
// };

// // Delete product
// export const deleteProduct = async (req, res) => {
//   try {
//     const deleted = await Product.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ message: "Product not found" });
//     res.json({ message: "Product deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Error deleting product", error });
//   }
// };
// // 












import Product from "../models/Product.js";

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error });
  }
};

// Get product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product", error });
  }
};

// Create product
export const createProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;
    const product = new Product({ name, price, description, category });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Error creating product", error });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, description, category },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Product not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating product", error });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error });
  }
};

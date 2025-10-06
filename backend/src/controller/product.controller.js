const productService = require("../services/product.service.js");

// CREATE SINGLE PRODUCT
const createProduct = async (req, res) => {
  try {
    // Ensure sizes is an array
    if (!Array.isArray(req.body.sizes)) req.body.sizes = [];
    
    const product = await productService.createProduct(req.body);
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// CREATE MULTIPLE PRODUCTS
const createMultipleProduct = async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ error: "Body must be an array of products" });
    }

    // Ensure sizes exists for each product
    req.body.forEach(p => {
      if (!Array.isArray(p.sizes)) p.sizes = [];
    });

    await productService.createMultipleProduct(req.body);
    return res.status(201).json({ message: "Products created successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
  const productId = req.params.id;
  try {
    const product = await productService.deleteProduct(productId);
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
  const productId = req.params.id;
  try {
    const product = await productService.updateProduct(productId, req.body);
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// FIND PRODUCT BY ID
const findProductById = async (req, res) => {
  const productId = req.params.id;
  try {
    const product = await productService.findProductById(productId);
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// GET ALL PRODUCTS
const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts(req.query);
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createProduct,
  createMultipleProduct,
  deleteProduct,
  updateProduct,
  findProductById,
  getAllProducts,
};

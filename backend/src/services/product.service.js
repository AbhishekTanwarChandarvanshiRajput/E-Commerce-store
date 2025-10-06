const Category = require("../models/category.model");
const Product = require("../models/product.model");

// Helper: normalize sizes array
function normalizeSizes(sizes) {
  if (!Array.isArray(sizes)) return [];
  return sizes.map(s => ({
    name: s.name || "",
    quantity: typeof s.quantity === "number" ? s.quantity : 0
  }));
}

// ===== CREATE SINGLE PRODUCT =====
async function createProduct(reqData) {
  // ======= TOP LEVEL CATEGORY =======
  let topLavel = await Category.findOne({ name: reqData.topLavelCategory });
  if (!topLavel) {
    topLavel = new Category({ name: reqData.topLavelCategory, lavel: 1 });
    await topLavel.save();
  }

  // ======= SECOND LEVEL CATEGORY =======
  let secondLavel = await Category.findOne({ name: reqData.secondLavelCategory, parentCategory: topLavel._id });
  if (!secondLavel) {
    secondLavel = new Category({ name: reqData.secondLavelCategory, lavel: 2, parentCategory: topLavel._id });
    await secondLavel.save();
  }

  // ======= THIRD LEVEL CATEGORY =======
  let thirdLavel = await Category.findOne({ name: reqData.thirdLavelCategory, parentCategory: secondLavel._id });
  if (!thirdLavel) {
    thirdLavel = new Category({ name: reqData.thirdLavelCategory, lavel: 3, parentCategory: secondLavel._id });
    await thirdLavel.save();
  }

  // ======= CREATE PRODUCT =======
  const product = new Product({
    title: reqData.title,
    color: reqData.color,
    description: reqData.description,
    discountedPrice: reqData.discountedPrice,
    discountPersent: reqData.discountPersent,
    imageUrl: reqData.imageUrl,
    brand: reqData.brand,
    price: reqData.price,
    sizes: normalizeSizes(reqData.sizes), // <-- ensure sizes stored properly
    quantity: reqData.quantity,
    category: thirdLavel._id
  });

  return await product.save();
}

// ===== DELETE PRODUCT =====
async function deleteProduct(productId) {
  const product = await findProductById(productId);
  if (!product) throw new Error("Product not found");
  await Product.findByIdAndDelete(productId);
  return "Product deleted successfully";
}

// ===== UPDATE PRODUCT =====
async function updateProduct(productId, reqData) {
  if (reqData.sizes) {
    reqData.sizes = normalizeSizes(reqData.sizes);
  }
  return await Product.findByIdAndUpdate(productId, reqData, { new: true });
}

// ===== FIND PRODUCT BY ID =====
async function findProductById(id) {
  const product = await Product.findById(id).populate("category").exec();
  if (!product) throw new Error("Product not found with id " + id);
  return product;
}

// ===== GET ALL PRODUCTS WITH FILTERS =====
async function getAllProducts(reqQuery) {
  let { category, color, sizes, minPrice, maxPrice, minDiscount, sort, stock, pageNumber, pageSize } = reqQuery;

  pageNumber = parseInt(pageNumber) || 1;
  pageSize = parseInt(pageSize) || 10;

  let query = Product.find().populate("category");

  // Category filter
  if (category) {
    const existCategory = await Category.findOne({ name: category });
    if (existCategory) {
      query = query.where("category").equals(existCategory._id);
    } else {
      return { content: [], currentPage: 1, totalPages: 0, totalProducts: 0 };
    }
  }

  // Color filter
  if (color) {
    const colorSet = new Set(color.split(",").map(c => c.trim().toLowerCase()));
    if (colorSet.size > 0) {
      const colorRegex = new RegExp([...colorSet].join("|"), "i");
      query = query.where("color").regex(colorRegex);
    }
  }

  // Sizes filter
  if (sizes) {
    const sizesSet = new Set(sizes.split(",").map(s => s.trim()));
    query = query.where("sizes.name").in([...sizesSet]);
  }

  // Price filter
  if (minPrice && maxPrice) {
    query = query.where("discountedPrice").gte(minPrice).lte(maxPrice);
  }

  // Discount filter
  if (minDiscount) {
    query = query.where("discountPersent").gte(minDiscount);
  }

  // Stock filter
  if (stock) {
    if (stock === "in_stock") query = query.where("quantity").gt(0);
    else if (stock === "out_of_stock") query = query.where("quantity").lt(1);
  }

  // Sorting
  if (sort) {
    const sortDirection = sort === "price_height" ? 1 : -1;
    query = query.sort({ discountedPrice: sortDirection });
  }

  // Pagination
  const totalProducts = await Product.countDocuments(query);
  const skip = (pageNumber - 1) * pageSize;
  query = query.skip(skip).limit(pageSize);

  const products = await query.exec();
  const totalPages = Math.ceil(totalProducts / pageSize);

  return {
    content: products,
    currentPage: pageNumber,
    totalPages: totalPages,
    totalProducts: totalProducts
  };
}

// ===== CREATE MULTIPLE PRODUCTS =====
async function createMultipleProduct(products) {
  if (!products || !Array.isArray(products)) throw new Error("Products array required");
  for (let product of products) {
    await createProduct(product);
  }
}

module.exports = {
  createProduct,
  deleteProduct,
  updateProduct,
  getAllProducts,
  findProductById,
  createMultipleProduct
};

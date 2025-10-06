const Cart = require("../models/cart.model");
const CartItem = require("../models/cartItem.model");
const Product = require("../models/product.model");

// Create a new cart for a user
async function createCart(userId) {
    try {
        const cart = new Cart({
            user: userId,
            cartItems: [],
            totalPrice: 0,
            totalDiscountedPrice: 0,
            discount: 0,
            totalItem: 0,
        });
        return await cart.save();
    } catch (error) {
        throw new Error("Error creating cart: " + error.message);
    }
}

// Get user's cart
async function findUserCart(userId) {
    try {
        let cart = await Cart.findOne({ user: userId });
        if (!cart) cart = await createCart(userId);

        const cartItems = await CartItem.find({ cart: cart._id }).populate("product");
        cart.cartItems = cartItems;

        // calculate totals
        let totalPrice = 0;
        let totalDiscountedPrice = 0;
        let totalItem = 0;

        for (const item of cartItems) {
            totalPrice += item.price * item.quantity;
            totalDiscountedPrice += item.discountedPrice * item.quantity;
            totalItem += item.quantity;
        }

        cart.totalPrice = totalPrice;
        cart.totalDiscountedPrice = totalDiscountedPrice;
        cart.discount = totalPrice - totalDiscountedPrice;
        cart.totalItem = totalItem;

        await cart.save();

        return cart;
    } catch (error) {
        throw new Error("Error finding user cart: " + error.message);
    }
}

// Add item to cart
async function addItemToCart(userId, { productId, quantity = 1, size }) {
    try {
        let cart = await Cart.findOne({ user: userId });
        if (!cart) cart = await createCart(userId);

        const product = await Product.findById(productId);
        if (!product) throw new Error("Product not found");

        // Validate size if product has sizes
        if (product.sizes && product.sizes.length > 0) {
            const validSizes = product.sizes.map(s => s.name);
            if (!size || !validSizes.includes(size)) {
                throw new Error(`Size "${size}" not available for this product`);
            }
        } else {
            size = "Default"; // fallback if product has no sizes
        }

        // Check if item already exists in cart
        let cartItem = await CartItem.findOne({ cart: cart._id, product: product._id, size });

        if (cartItem) {
            cartItem.quantity += quantity;
            await cartItem.save();
        } else {
            cartItem = new CartItem({
                cart: cart._id,
                product: product._id,
                size,
                quantity,
                price: product.price,
                discountedPrice: product.discountedPrice,
                userId: userId, // ✅ MUST include userId
            });
            await cartItem.save();
        }

        return await findUserCart(userId);
    } catch (error) {
        throw new Error("Error adding item to cart: " + error.message);
    }
}

module.exports = {
    createCart,
    findUserCart,
    addItemToCart,
};

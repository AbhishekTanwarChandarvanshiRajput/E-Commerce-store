const Cart = require("../models/cart.model");
const CartItem = require("../models/cartItem.model");
const Product = require("../models/product.model");

// Create a new cart for a user
async function createCart(userId) {
    const cart = new Cart({
        user: userId,
        cartItems: [],
        totalPrice: 0,
        totalDiscountedPrice: 0,
        discount: 0,
        totalItem: 0
    });
    return await cart.save();
}

// Get the user's cart with items and totals
async function findUserCart(userId) {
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
    cart.totalItem = totalItem;
    cart.discount = totalPrice - totalDiscountedPrice;
    cart.totalDiscountedPrice = totalDiscountedPrice;

    await cart.save(); // keep DB in sync
    return cart;
}

// Add a product to the user's cart
async function addItemToCart(userId, { productId, quantity = 1, size }) {
    let cart = await Cart.findOne({ user: userId });
    if (!cart) cart = await createCart(userId);

    const product = await Product.findById(productId);
    if (!product) throw new Error("Product not found");

    // Validate size if product has sizes
    if (size && product.sizes && !product.sizes.some(s => s.name === size)) {
        throw new Error(`Size "${size}" not available for this product`);
    }

    let cartItem = await CartItem.findOne({ cart: cart._id, product: product._id, size });

    if (cartItem) {
        cartItem.quantity += quantity;
        await cartItem.save();
    } else {
        cartItem = new CartItem({
            userId: userId,       // required by schema
            cart: cart._id,
            product: product._id,
            size: size || null,
            quantity,
            price: product.price,
            discountedPrice: product.discountedPrice
        });
        await cartItem.save();
    }

    return await findUserCart(userId);
}

// Find a cart item by ID
async function findCartItemById(cartItemId) {
    const cartItem = await CartItem.findById(cartItemId).populate("product");
    if (!cartItem) throw new Error(`CartItem not found with id: ${cartItemId}`);
    return cartItem;
}
async function updateCartItem(userId, cartItemId, { quantity, size }) {
    const item = await findCartItemById(cartItemId);

    // Check cart ownership
    const cart = await Cart.findById(item.cart);
    if (!cart || cart.user.toString() !== userId.toString()) {
        throw new Error("You cannot update this cart item");
    }

    if (quantity) item.quantity = quantity;
    if (size) item.size = size;

    // Recalculate prices
    item.price = item.quantity * item.product.price;
    item.discountedPrice = item.quantity * item.product.discountedPrice;

    return await item.save();
}


// Remove a cart item
async function removeCartItem(userId, cartItemId) {
    const item = await findCartItemById(cartItemId);

    const cart = await Cart.findById(item.cart);
    if (!cart || cart.user.toString() !== userId.toString()) {
        throw new Error("You cannot remove this cart item");
    }

    await CartItem.findByIdAndDelete(cartItemId);
    return { message: "Cart item removed successfully" };
}

module.exports = {
    createCart,
    findUserCart,
    addItemToCart,
    removeCartItem,
    updateCartItem,
};

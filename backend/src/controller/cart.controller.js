const cartService = require("../services/cart.service");

// Get user's cart
const findUserCart = async (req, res) => {
    const user = req.user;
    try {
        const cart = await cartService.findUserCart(user._id);
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add item to cart
const addItemToCart = async (req, res) => {
    const user = req.user;
    const { productId, quantity = 1, size } = req.body;

    if (!productId) {
        return res.status(400).json({ error: "Product ID is required" });
    }

    try {
        const updatedCart = await cartService.addItemToCart(user._id, { productId, quantity, size });
        res.status(200).json({ message: "Item added to cart successfully", cart: updatedCart });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { findUserCart, addItemToCart };

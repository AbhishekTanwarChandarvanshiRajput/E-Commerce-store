
const Address = require("../models/address.model.js")
const cartService = require("../services/cart.service.js")
const Order=require("../models/order.model.js")
const OrderItem=require("../models/orderItems.model.js")
async function createOrder(user, shippAddress) {
    let address;
    if (shippAddress._id) {
        let existAddress = await Address.findById(shippAddress._id)
        address = existAddress;
    } else {
        address = new Address(shippAddress)
        address.user = user;
        await address.save()
        user.address.push(address)
        await user.save();
    }

    const cart = await cartService.findUserCart(user._id);
    const orderItemsArray = []; // array to store OrderItem IDs

for (const item of cart.cartItems) {
    const orderItem = new OrderItem({
        price: item.price,
        product: item.product,
        quantity: item.quantity,
        size: item.size,
        userId: user._id, // always from backend
        discountedPrice: item.discountedPrice,
    });
    const savedItem = await orderItem.save();
    orderItemsArray.push(savedItem._id); // ✅ push works
}

const createdOrder = new Order({
    user: user._id,
    orderItems: orderItemsArray,
    totalPrice: cart.totalPrice,
    totalDiscountedPrice: cart.discountedPrice || cart.totalPrice,
    discount: cart.discount || 0,
    totalItem: cart.totalItem,
    shippingAddress: address._id,
    paymentDetails: {
        paymentMethod: "COD", // or "UPI", "CARD" from frontend
        paymentStatus: "PENDING", // optional, default is "PENDING"
    }
});


    const savedOrder = await createdOrder.save();
    return savedOrder;
}

async function placeOrder(orderId) {
    const order = await findOrderById(orderId)
    order.orderStatus = "PLACED"
    order.paymentDetails.status = "COMPLETED"
    return await order.save()
}
async function confirmedOrder(orderId) {
    const order = await findOrderById(orderId);
    if (!order) throw new Error("Order not found");

    order.orderStatus = "CONFIRMED";
    return await order.save();
}

async function shippOrder(orderId) {
    const order = await findOrderById(orderId)
    order.orderStatus = "SHIPPED"

    return await order.save()
}
async function deliverOrders(orderId) {
    const order = await findOrderById(orderId);
    if (!order) throw new Error("Order not found");
    order.orderStatus = "DELIVERED"; // ✅ only update status
    const updatedOrder = await order.save();
    return updatedOrder;
}

async function cancelOrder(orderId) {
    const order = await findOrderById(orderId)
    order.orderStatus = "CANCELLED"

    return await order.save()
}   

async function findOrderById(orderId) {
    const order = await Order.findById(orderId)
        .populate("user")
        .populate({ path: "orderItems", populate: { path: "product" } })
        .populate("shippingAddress")
    return order;
}
async function userOrderHistory(userId) {
    try {
        const orders = await Order.find({ user: userId, orderStatus: "PLACED" })
            .populate({ path: "orderItems", populate: { path: "product" } })
            .lean();
        return orders;
    } catch (error) {
        throw new Error(error.message);
    }
}

async function getAllOrders() {
    return await Order.find()
        .populate({ path: "orderItems", populate: { path: "product" } }).lean();

}


async function deleteOrder(orderId) {
    const order = await findOrderById(orderId);

    await Order.findByIdAndDelete(order._id);
    return { message: "Order deleted successfully" };
}
const placeOrders = async (req, res) => {
    const orderId = req.params.orderId;
    try {
        const orders = await orderService.placeOrder(orderId);
        return res.status(200).send(orders);
    } catch (error) {
        return res.status(500).send({ error: error.message });
    }
};



module.exports = { placeOrder,createOrder,confirmedOrder, placeOrder, shippOrder, deliverOrders , cancelOrder, findOrderById, userOrderHistory, getAllOrders, deleteOrder }
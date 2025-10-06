  const mongoose = require("mongoose");
  const { Schema } = mongoose;

  const orderSchema = new Schema({
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users", 
      required: true,
    },
    orderItems: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "orderItems", 
        required: true,
      },
    ],
    orderDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    deliveryDate: {
      type: Date,
    },
    shippingAddress: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "addresses", 
      required: true,
    },
    paymentDetails: {
      paymentMethod: {
        type: String, 
        required: true,
      },
      transactionId: {
        type: String,
      },
      paymentId: {
        type: String, 
      },
      paymentStatus: {
        type: String,
        
        default: "PENDING",
      },
    },

    totalPrice: {
      type: Number,
      required: true,
    },
    totalDiscountedPrice: {
      type: Number,
      required: true,
    },
    discount: {
      type: Number,
      default: 0,
    },
    orderStatus: {
      type: String,
      enum: ["PENDING", "SHIPPED", "DELIVERED", "CANCELLED", "CONFIRMED","PLACED"],
      default: "PENDING",
    },
    totalItem:{
      type:Number,
      required:true,
    },
    createdAt:{
      type:Date,
      default:Date.now(),
    }
    });

  const Order = mongoose.model("orders", orderSchema);

  module.exports = Order;
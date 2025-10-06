const mongoose = require("mongoose");
const { Schema } = mongoose;

const ratingSchema = new Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users", // should match your User model name
    required: true,
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "products", 
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Rating = mongoose.model("ratings", ratingSchema);

module.exports = Rating;

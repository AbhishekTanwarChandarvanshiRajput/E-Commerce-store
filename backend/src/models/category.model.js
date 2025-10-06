const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 50,
  },
  parentCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "categories", 
  
  },
  lavel: {
    type: Number,
    required: true,
    default: 1, 
  },
});

const Category = mongoose.model("categories", categorySchema);

module.exports = Category;

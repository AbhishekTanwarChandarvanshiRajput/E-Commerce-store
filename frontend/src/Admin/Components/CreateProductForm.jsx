import React, { useState, Fragment } from "react";
import {
  Grid,
  TextField,
  Button,
  Typography,
  Divider,
  MenuItem,
  Box,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { createProduct } from "../../State/Product/Action";


const initialSizes = [
  { name: "S", quantity: 0 },
  { name: "M", quantity: 0 },
  { name: "L", quantity: 0 },
  
];

const CreateProductForm = () => {
  const dispatch = useDispatch();

  const [productData, setProductData] = useState({
    imageUrl: "",
    brand: "",
    title: "",
    color: "",
    price: "",
    discountedPrice: "",
    discountPersent: "",
    quantity: "",
    topLavelCategory: "",
    secondLavelCategory: "",
    thirdLavelCategory: "",
    description: "",
    size: initialSizes,
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSizeChange = (e, index) => {
    const { name, value } = e.target;
    
    const sizes = [...productData.size];
    sizes[index][name] = value;
    setProductData((pre) => ({ ...pre, size: sizes }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createProduct( productData ));
    console.log("Product Data:", productData);
  };

  return (
    <Fragment>
      
        <Typography variant="h3" sx={{ mb: 3, textAlign: "center" }}>
          Add New Product
        </Typography>
          <form onSubmit={handleSubmit}>
        {/* Image URL */}
        <TextField
          fullWidth
          label="Image URL"
          name="imageUrl"
          value={productData.imageUrl}
          onChange={handleChange}
          sx={{ mb: 3, minHeight: 60 }}
        />

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Brand"
              name="brand"
              value={productData.brand}
              onChange={handleChange}
              sx={{ minHeight: 60 }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Title"
              name="title"
              value={productData.title}
              onChange={handleChange}
              sx={{ minHeight: 60 }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Color"
              name="color"
              value={productData.color}
              onChange={handleChange}
              sx={{ minHeight: 60 }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Quantity"
              name="quantity"
              type="number"
              value={productData.quantity}
              onChange={handleChange}
              sx={{ minHeight: 60 }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Price"
              name="price"
              type="number"
              value={productData.price}
              onChange={handleChange}
              sx={{ minHeight: 60 }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Discounted Price"
              name="discountedPrice"
              type="number"
              value={productData.discountedPrice}
              onChange={handleChange}
              sx={{ minHeight: 60 }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Discount Percentage"
              name="discountPersent"
              type="number"
              value={productData.discountPersent}
              onChange={handleChange}
              sx={{ minHeight: 60 }}
            />
          </Grid>
        </Grid>

        {/* Categories */}
        <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
          Categories
        </Typography>
        <Divider sx={{ mb: 3 }} />
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <TextField
              select
              fullWidth
              label="Top Level Category"
              name="topLavelCategory"
              value={productData.topLavelCategory}
              onChange={handleChange}
              sx={{ minHeight: 70 }}
            >
              <MenuItem value="kids">Kids</MenuItem>
              <MenuItem value="women">Women</MenuItem>
              <MenuItem value="Men">Men</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              select
              fullWidth
              label="Second Level Category"
              name="secondLavelCategory"
              value={productData.secondLavelCategory}
              onChange={handleChange}
              sx={{ minHeight: 70 }}
            >
              <MenuItem value="accessories">Accessories</MenuItem>
              <MenuItem value="brands">Brands</MenuItem>
              <MenuItem value="Clothing">Cloths</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} sm={4}>
            <TextField
              select
              fullWidth
              label="Third Level Category"
              name="thirdLavelCategory"
              value={productData.thirdLavelCategory}
              onChange={handleChange}
              sx={{ minHeight: 70 }}
            >
              <MenuItem value="tops">Tops</MenuItem>
              <MenuItem value="t-shirts">T-Shirts</MenuItem>
              <MenuItem value="saree">Saree</MenuItem>
              <MenuItem value="lengha_choli">Lengha Choli</MenuItem>
               <MenuItem value="mens_kurta">mens_kurta</MenuItem>
            </TextField>
          </Grid>
        </Grid>

        {/* Sizes */}
        <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
          Sizes
        </Typography>
        <Divider sx={{ mb: 3 }} />
        {productData.size.map((size, index) => (
          <Grid container spacing={3} >
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Size Name"
                name="name"
                value={size.name}
                onChange={(e) => handleSizeChange(e, index)}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Quantity"
                name="quantity"
                type="number"
                value={size.quantity}
                onChange={(e) => handleSizeChange(e, index)}
                sx={{ minHeight: 70 }}
              />
            </Grid>
          </Grid>
        ))}

        {/* Description */}
        <TextField
          fullWidth
          label="Description"
          multiline
          rows={4}
          name="description"
          value={productData.description}
          onChange={handleChange}
          sx={{ mb: 3, minHeight: 80 }}
        />

        <Button
          variant="contained"
          size="large"
          type="submit"
          sx={{ py: 2, px: 4, fontWeight: 600 }}
        >
          Add New Product
        </Button>
        </form>
    
    </Fragment>
  );
};

export default CreateProductForm;

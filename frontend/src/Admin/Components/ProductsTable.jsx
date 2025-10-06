import { Avatar, Button, Card, CardHeader, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct, findProducts } from "../../State/Product/Action";

const ProductsTable = () => {
  const dispatch = useDispatch();
  const { product } = useSelector(store => store); // existing selector

  const data = {
    category: "mens_kurta",
    colors: [],
    sizes: [],
    minPrice: 0,
    maxPrice: 10000,
    minDiscount: 0,
    sort: 'price_low',
    pageNumber: 0,
    pageSize: 100,
    stock: "",
  };

  const handleProductDelete = async (productId) => {
    await dispatch(deleteProduct(productId));
    dispatch(findProducts(data)); // refresh after delete
  }

  useEffect(() => {
    dispatch(findProducts(data));
  }, [dispatch]);

  return (
    <div style={{ padding: 8 ,width:1325}}>
      <Card sx={{
    borderRadius: 3,
    boxShadow: 6,
    background: "linear-gradient(135deg, #f9fafb 0%, #e3f2fd 100%)",
    width: "100%",
    maxWidth: 1800,    // wider card for desktop
    minHeight: 180,    // same height as Achievement card
    mx: "auto",
    p: 2
  }}>
        <CardHeader title="All Products" />
        <TableContainer component={Paper} sx={{ width: '100%' }}>
          <Table sx={{ width: '100%' }} aria-label="products table">
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: '10%' }}>Image</TableCell>
                <TableCell sx={{ width: '25%' }}>Title</TableCell>
                <TableCell sx={{ width: '20%' }}>Category</TableCell>
                <TableCell sx={{ width: '15%' }}>Price</TableCell>
                <TableCell sx={{ width: '15%' }}>Quantity</TableCell>
                <TableCell sx={{ width: '15%' }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {product?.products?.content?.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>
                    <Avatar src={item.imageUrl} />
                  </TableCell>
                  <TableCell>{item.title}</TableCell>
                  <TableCell>{item.category?.name}</TableCell>
                  <TableCell>{item.price}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>
                    <Button
                      onClick={() => handleProductDelete(item._id)}
                      variant='outlined'
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {!product?.products?.content?.length && (
                <TableRow>
                  <TableCell colSpan={6} align="center">No products found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </div>
  );
}

export default ProductsTable;

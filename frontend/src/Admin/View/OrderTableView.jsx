import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteOrder,
  getOrders,
  confirmOrder,
  shipOrder,
  deliveredOrder,
  cancelOrder,
  placeOrder,
} from "../../State/Admin/Order/Action";
import {
  Button,
  Card,
  CardHeader,
  CircularProgress,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Avatar,
  Box,
} from "@mui/material";

const OrderTableView = () => {
  const dispatch = useDispatch();
  const { adminOrder } = useSelector((store) => store);
  const { loading, error, orders } = adminOrder || {};

  const [anchorEl, setAnchorEl] = useState(null);
  const [activeOrderId, setActiveOrderId] = useState(null);

  useEffect(() => {
    dispatch(getOrders());
  }, [dispatch]);

  const handleMenuOpen = (event, orderId) => {
    setAnchorEl(event.currentTarget);
    setActiveOrderId(orderId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setActiveOrderId(null);
  };

  const handleStatusChange = async (orderId, action) => {
    const status = action.toUpperCase();
    switch (status) {
      case "PLACED":
        await dispatch(placeOrder(orderId));
        break;
      case "CONFIRMED":
        await dispatch(confirmOrder(orderId));
        break;
      case "SHIPPED":
        await dispatch(shipOrder(orderId));
        break;
      case "DELIVERED":
        await dispatch(deliveredOrder(orderId));
        break;
      case "CANCELLED":
        await dispatch(cancelOrder(orderId));
        break;
      default:
        break;
    }
    handleMenuClose();
    dispatch(getOrders()); // refresh table
};

  const handleDelete = (orderId) => {
    dispatch(deleteOrder(orderId));
  };

  const statusColors = {
    PENDING: "#ffc107",
    PLACED: "#6c757d",
    CONFIRMED: "#fd7e14",
    SHIPPED: "#0d6efd",
    DELIVERED: "#198754",
    CANCELLED: "#dc3545",
  };

  return (
    <div style={{ padding: 8, width: "100%" }}>
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: 6,
          background: "linear-gradient(135deg, #f9fafb 0%, #e3f2fd 100%)",
          mx: "auto",
          p: 2,
        }}
      >
        <CardHeader title="Recent Orders" />

        {loading ? (
          <Box textAlign="center" p={4}>
            <CircularProgress />
            <Typography variant="body1" sx={{ mt: 2 }}>
              Loading orders...
            </Typography>
          </Box>
        ) : error ? (
          <Typography color="error" textAlign="center" p={4}>
            {error || "Failed to load orders"}
          </Typography>
        ) : (
          <TableContainer component={Paper}>
            <Table aria-label="orders table">
              <TableHead>
                <TableRow>
                  
                  <TableCell>Items</TableCell>
                  <TableCell>Order ID</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Status</TableCell>
                 
                </TableRow>
              </TableHead>

              <TableBody>
                {orders && orders.length > 0 ? (
                  orders.slice(0,5).map((order) => {
                    const orderTotal = order.orderItems.reduce(
                      (sum, item) =>
                        sum + (item.product?.discountedPrice || 0) * item.quantity,
                      0
                    );

                    return (
                      <TableRow key={order._id}>
                        {/* Order ID */}
                       
                        {/* Items */}
                        <TableCell>
                          {order.orderItems.map((item) => (
                            <Box
                              key={item._id}
                              display="flex"
                              alignItems="center"
                              mb={1}
                            >
                              <Avatar
                                src={item.product?.imageUrl}
                                alt={item.product?.title}
                                sx={{ width: 32, height: 32, mr: 1 }}
                              />
                              <Typography variant="body2">
                                {item.product?.title}
                              </Typography>
                            </Box>
                          ))}
                        </TableCell>
                           <TableCell>{order._id}</TableCell>

                        {/* Quantity */}
                        <TableCell>
                          {order.orderItems.map((item) => (
                            <Typography key={item._id} variant="body2">
                              {item.quantity}
                            </Typography>
                          ))}
                        </TableCell>


                      

                        {/* Order Status */}
                        <TableCell>
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "5px",
                              color: "#fff",
                              backgroundColor:
                                statusColors[order.orderStatus] || "gray",
                              textTransform: "capitalize",
                              fontWeight: 500,
                              fontSize: "0.875rem",
                            }}
                          >
                            {order.orderStatus}
                          </span>
                        </TableCell>

                      
                        
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      <Typography>No orders found.</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
    </div>
  );
};

export default OrderTableView;

import React, { useEffect } from "react";
import AddressCard from "../AddressCard/AddressCard";
import { Button } from "@mui/material";
import CartItem from "../Cart/CartItem";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { getOrderById } from "../../../State/Order/Action";

const OrderSummary = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const orderId = searchParams.get("order_id");

  const { order } = useSelector((store) => store);

  useEffect(() => {
    if (orderId) dispatch(getOrderById(orderId));
  }, [orderId, dispatch]);

  const handleCheckOut=()=>{
    dispatch(createPayment(orderId))
  }

  // Calculations
  const orderItems = order.order?.orderItems || [];
  const totalPrice = orderItems.reduce(
    (acc, item) => acc + (item.product?.price || 0) * (item.quantity || 1),
    0
  );
  const totalDiscountedPrice = orderItems.reduce(
    (acc, item) =>
      acc + (item.product?.discountedPrice ?? item.product?.price ?? 0) * (item.quantity || 1),
    0
  );
  const discount = totalPrice - totalDiscountedPrice;

  return (
    <div className="lg:px-10 py-5">
      {/* Shipping Address */}
      <div className="p-5 shadow-lg rounded-md border mb-5">
        <AddressCard address={order.order?.shippingAddress} />
      </div>

      {/* Order Items and Price Details */}
      <div className="lg:grid grid-cols-3 gap-5 relative">
        {/* Cart Items */}
        <div className="col-span-2 space-y-4">
          {orderItems.length > 0 ? (
            orderItems.map((item) => <CartItem key={item._id} item={item} />)
          ) : (
            <p className="text-gray-500">No items in this order.</p>
          )}
        </div>

        {/* Price Details */}
        <div className="px-5 sticky top-0 h-[100vh] mt-5 lg:mt-0">
          <div className="border p-5 rounded-md shadow-md">
            <p className="uppercase font-bold text-lg opacity-80 pb-4">Price Details</p>
            <hr />
            <div className="space-y-3 font-medium mt-3">
              <div className="flex justify-between text-gray-900">
                <span>Price</span>
                <span>&#8377;{totalPrice}</span>
              </div>
              <div className="flex justify-between text-gray-900">
                <span>Discount</span>
                <span className="text-green-600">-&#8377;{discount}</span>
              </div>
              <div className="flex justify-between text-gray-900">
                <span>Delivery Charge</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-gray-900 font-bold text-lg pt-2">
                <span>Total Amount</span>
                <span className="text-green-600">&#8377;{totalDiscountedPrice}</span>
              </div>
            </div>

            <Button
              variant="contained"
              fullWidth
              sx={{ px: "2.5rem", py: "0.7rem", bgcolor: "#9155fd", mt: 5 }}
              onClick={handleCheckOut}
            >
              Payment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;

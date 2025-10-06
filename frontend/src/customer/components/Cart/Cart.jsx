import React, { useEffect } from "react";
import CartItem from "./CartItem";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCart } from "../../../State/Cart/Action";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(getCart());
  }, [dispatch]);

  const handleCheckout = () => {
    navigate("/checkout?step=2");
  };

  // Correct price calculations based on product price and quantity
  const totalMrp = cart?.cartItems?.reduce((acc, item) => {
    const price = item.product?.price || 0;
    return acc + price * (item.quantity || 1);
  }, 0) || 0;

  const totalDiscountedPrice = cart?.cartItems?.reduce((acc, item) => {
    const discountedPrice = item.product?.discountedPrice ?? item.product?.price ?? 0;
    return acc + discountedPrice * (item.quantity || 1);
  }, 0) || 0;

  const totalDiscount = totalMrp - totalDiscountedPrice;

  return (
    <div className="lg:grid grid-cols-3 lg:px-16 relative">
      {/* Cart Items Section */}
      <div className="col-span-2">
        {cart?.cartItems?.length > 0 ? (
          cart.cartItems.map((item) => <CartItem key={item._id} item={item} />)
        ) : (
          <p className="p-5 text-gray-500">Your cart is empty.</p>
        )}
      </div>

      {/* Price Details Section */}
      <div className="px-5 sticky top-0 min-h-screen mt-5 lg:mt-0 overflow-auto">
        <div className="border p-5">
          <p className="uppercase font-bold opacity-60 pb-4">Price Details</p>
          <hr />
          <div className="space-y-3 font-semibold mb-10">
            <div className="flex justify-between pt-3 text-black">
              <span>Price</span>
              <span>&#8377;{totalMrp}</span>
            </div>
            <div className="flex justify-between pt-3">
              <span>Discount</span>
              <span className="text-green-600">-&#8377;{totalDiscount}</span>
            </div>
            <div className="flex justify-between pt-3">
              <span>Delivery Charge</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="flex justify-between pt-3 font-bold">
              <span>Total Amount</span>
              <span className="text-green-600">&#8377;{totalDiscountedPrice}</span>
            </div>
          </div>
          <Button
            onClick={handleCheckout}
            variant="contained"
            className="w-full mt-5"
            sx={{ px: "2.5rem", py: "0.7rem", bgcolor: "#9155fd" }}
          >
            CheckOut
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

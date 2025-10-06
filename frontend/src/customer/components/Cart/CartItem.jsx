import { Button, IconButton } from "@mui/material";
import React from "react";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { useDispatch } from "react-redux";
import { updateCartItem, removeCartItem } from "../../../State/Cart/Action";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleIncrease = () => {
    dispatch(
      updateCartItem({
        cartItemId: item._id,
        data: { quantity: item.quantity + 1 },
      })
    );
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      dispatch(
        updateCartItem({
          cartItemId: item._id,
          data: { quantity: item.quantity - 1 },
        })
      );
    } else {
      dispatch(removeCartItem(item._id));
    }
  };

  const handleRemove = () => {
    dispatch(removeCartItem(item._id));
  };

  // Correct price calculation
  const productPrice = item.product?.price || 0;
  const productDiscountedPrice = item.product?.discountedPrice ?? productPrice;
  const quantity = item.quantity || 1;

  const totalPrice = productPrice * quantity;
  const totalDiscountedPrice = productDiscountedPrice * quantity;
  const discountPercent = item.product?.discountPersent || 0; // ✅ Fixed typo

  return (
    <div className="p-5 shadow-lg border rounded-md mb-4">
      <div className="flex items-center">
        <div className="w-[5rem] h-[5rem] lg:w-[9rem] lg:h-[9rem]">
          <img
            src={item.product?.imageUrl || "https://via.placeholder.com/150"}
            alt={item.product?.title || "Product"}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="ml-5 space-y-1 flex-1">
          <p className="font-semibold">{item.product?.title || "Product"}</p>
          <p className="opacity-70">Size: {item.size || "N/A"}</p>
          <p className="opacity-70">Seller: {item.product?.brand || "N/A"}</p>

          {/* Price details */}
          <div className="flex space-x-5 items-center text-lg lg:text-xl text-gray-900 mt-2">
            <p className="font-semibold">&#8377;{totalDiscountedPrice}</p>
            {productDiscountedPrice < productPrice && (
              <p className="opacity-50 line-through">&#8377;{totalPrice}</p>
            )}
            {discountPercent > 0 && (
              <p className="text-green-600 font-semibold">{discountPercent}% off</p>
            )}
          </div>
        </div>
      </div>

      {/* Quantity and Remove */}
      <div className="lg:flex items-center lg:justify-between pt-4">
        <div className="flex items-center space-x-2">
          <IconButton onClick={handleDecrease} disabled={quantity <= 1}>
            <RemoveCircleOutlineIcon />
          </IconButton>
          <span className="py-1 px-7 border rounded-sm">{quantity}</span>
          <IconButton onClick={handleIncrease} sx={{ color: "rgb(145 85 253)" }}>
            <AddCircleOutlineIcon />
          </IconButton>
        </div>
        <div className="mt-3 lg:mt-0">
          <Button onClick={handleRemove} sx={{ color: "rgb(145 85 253)" }}>
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;

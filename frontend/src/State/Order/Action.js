import { 
  CREATE_ORDER_REQUEST, 
  CREATE_ORDER_SUCCESS, 
  CREATE_ORDER_FAILURE, 
  GET_ORDER_BY_ID_REQUEST,
  GET_ORDER_BY_ID_SUCCESS,
  GET_ORDER_BY_ID_FAILURE
} from "./ActionType";

import {api} from "../../config/apiConfig"; // must be default export

// ================= CREATE ORDER =================
export const createOrder = ({ address, navigate }) => async (dispatch) => {
  dispatch({ type: CREATE_ORDER_REQUEST });

  try {
    // Only send shippingAddress
    const payload = { ...address }; // or { shippingAddress: address } if backend expects that
    console.log("Payload sending to backend:", payload);

    const { data } = await api.post("/api/orders/", payload);

    console.log("Created order:", data);

    dispatch({
      type: CREATE_ORDER_SUCCESS,
      payload: data,
    });

    if (data._id && navigate) {
      navigate(`/checkout?step=3&order_id=${data._id}`);
    }
  } catch (error) {
    console.error("Create order error:", error);
    dispatch({
      type: CREATE_ORDER_FAILURE,
      payload: error.response?.data?.error || error.message,
    });
  }
};


// ================= GET ORDER BY ID =================
export const getOrderById = (orderId) => async (dispatch) => {
  if (!orderId) {
    console.error("No order ID provided");
    dispatch({
      type: GET_ORDER_BY_ID_FAILURE,
      payload: "Order ID is missing",
    });
    return;
  }

  dispatch({ type: GET_ORDER_BY_ID_REQUEST });

  try {
    const { data } = await api.get(`/api/orders/${orderId}`);
    console.log("Order by ID:", data);

    dispatch({
      type: GET_ORDER_BY_ID_SUCCESS,
      payload: data,
    });

  } catch (error) {
    console.error("Get order by ID error:", error);
    dispatch({
      type: GET_ORDER_BY_ID_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};
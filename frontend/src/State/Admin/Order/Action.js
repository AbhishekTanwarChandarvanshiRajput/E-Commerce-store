// orderActions.js
import { api } from "../../../config/apiConfig";
import {
  GET_ORDERS_REQUEST,
  GET_ORDERS_SUCCESS,
  GET_ORDERS_FAILURE,
  CONFIRMED_ORDER_REQUEST,
  CONFIRMED_ORDER_SUCCESS,
  CONFIRMED_ORDER_FAILURE,
  DELIVERED_ORDER_REQUEST,
  DELIVERED_ORDER_SUCCESS,
  DELIVERED_ORDER_FAILURE,
  CANCELED_ORDER_REQUEST,
  CANCELED_ORDER_SUCCESS,
  CANCELED_ORDER_FAILURE,
  DELETE_ORDER_REQUEST,
  DELETE_ORDER_SUCCESS,
  DELETE_ORDER_FAILURE,
  PLACED_ORDER_REQUEST,
  PLACED_ORDER_SUCCESS,
  PLACED_ORDER_FAILURE,
   SHIP_ORDER_REQUEST,
  SHIP_ORDER_SUCCESS,
  SHIP_ORDER_FAILURE,
} from "./ActionType";

// ==========================
// Get all orders
// ==========================
export const getOrders = () => async (dispatch) => {
  dispatch({ type: GET_ORDERS_REQUEST });
  try {
    const response = await api.get("/api/admin/orders/");
    console.log("All orders:", response.data);
    dispatch({ type: GET_ORDERS_SUCCESS, payload: response.data });
  } catch (error) {
    console.log("Get orders error:", error);
    dispatch({ type: GET_ORDERS_FAILURE, payload: error.message });
  }
};

export const shipOrder = (orderId) => async (dispatch) => {
  dispatch({ type: SHIP_ORDER_REQUEST });
  try {
    const response = await api.put(`/api/admin/orders/${orderId}/ship`);
    console.log("Shipped order:", response.data);
    dispatch({ type: SHIP_ORDER_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: SHIP_ORDER_FAILURE, payload: error.message });
  }
};

// ==========================
// Confirm order
// ==========================
export const confirmOrder = (orderId) => async (dispatch) => {
  dispatch({ type: CONFIRMED_ORDER_REQUEST });
  try {
    const response = await api.put(`/api/admin/orders/${orderId}/confirmed`);
    console.log("Confirmed order:", response.data);
    dispatch({ type: CONFIRMED_ORDER_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: CONFIRMED_ORDER_FAILURE, payload: error.message });
  }
};

// ==========================
// Delivered order
// ==========================
export const deliveredOrder = (orderId) => async (dispatch) => {
  dispatch({ type: DELIVERED_ORDER_REQUEST });
  try {
    const response = await api.put(`/api/admin/orders/${orderId}/deliver`);
    console.log("Delivered order:", response.data);
    dispatch({ type: DELIVERED_ORDER_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: DELIVERED_ORDER_FAILURE, payload: error.message });
  }
};


// ==========================
// Cancel order
// ==========================
export const cancelOrder = (orderId) => async (dispatch) => {
  dispatch({ type: CANCELED_ORDER_REQUEST });
  try {
    const response = await api.put(`/api/admin/orders/${orderId}/cancel`);
    console.log("Canceled order:", response.data);
    dispatch({ type: CANCELED_ORDER_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: CANCELED_ORDER_FAILURE, payload: error.message });
  }
};

// ==========================
// Delete order
// ==========================
export const deleteOrder = (orderId) => async (dispatch) => {
  dispatch({ type: DELETE_ORDER_REQUEST });
  try {
    // Use PUT instead of DELETE
    const { data } = await api.put(`/api/admin/orders/${orderId}/delete`);
    console.log("Deleted order:", data);
    dispatch({ type: DELETE_ORDER_SUCCESS, payload: orderId });
  } catch (error) {
    dispatch({
      type: DELETE_ORDER_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};


// ==========================
// Place order (example if needed)
// ==========================
export const placeOrder = (orderId) => async (dispatch) => {
  dispatch({ type: PLACED_ORDER_REQUEST });
  try {
    const { data } = await api.put(`/api/admin/orders/${orderId}/place`);
    dispatch({ type: PLACED_ORDER_SUCCESS, payload: data });
    dispatch(getOrders());
  } catch (error) {
    dispatch({
      type: PLACED_ORDER_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};


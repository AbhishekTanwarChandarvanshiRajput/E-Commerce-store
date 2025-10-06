import { CREATE_PAYMENT_REQUEST, CREATE_PAYMENT_SUCCESS, CREATE_PAYMENT_FAILURE } from "../ActionType";
import {api} from "../../config/apiConfig";
import { UPDATE_ITEM_IN_CART_FAILURE, UPDATE_ITEM_IN_CART_REQUEST } from "../Cart/ActionType";
import { UPDATE_PAYMENT_FAILURE, UPDATE_PAYMENT_REQUEST, UPDATE_PAYMENT_SUCCESS } from "./ActionType";

// Async action to create a payment
export const createPayment = (orderId) => async (dispatch) => {
  dispatch({ type: CREATE_PAYMENT_REQUEST });

  try {
    const { data } = await api.post(`/api/payments/${orderId}`,{});

    if (data.payment_link_url) {
      window.location.href = data.payment_link_url; // Redirect to Razorpay payment page
    }

    dispatch({ type: CREATE_PAYMENT_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ 
      type: CREATE_PAYMENT_FAILURE, 
      payload: error.response?.data?.message || error.message 
    });
  }
};


export const updatPaument= (reqData) => async (dispatch) => {
  dispatch({ type: UPDATE_PAYMENT_REQUEST});

  try {
    const { data } = await api.get(`/api/payments?payment_id=${reqData.paymentId}&order_id=${reqData.orderId}`,{});


    dispatch({ type: UPDATE_PAYMENT_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ 
      type: UPDATE_PAYMENT_FAILURE, 
      payload: error.response?.data?.message || error.message 
    });
  }
};


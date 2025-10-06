import {
  CREATE_PAYMENT_REQUEST,
  CREATE_PAYMENT_SUCCESS,
  CREATE_PAYMENT_FAILURE,
  UPDATE_PAYMENT_REQUEST,
  UPDATE_PAYMENT_SUCCESS,
  UPDATE_PAYMENT_FAILURE,
} from "./ActionType";

const initialState = {
  loading: false,
  error: null,
  payment: null,
  updateLoading: false,
  updateError: null,
  updatedPayment: null,
};

export const paymentReducer = (state = initialState, action) => {
  switch (action.type) {
    // ---- CREATE PAYMENT ----
    case CREATE_PAYMENT_REQUEST:
      return { ...state, loading: true, error: null };
    case CREATE_PAYMENT_SUCCESS:
      return { ...state, loading: false, payment: action.payload, error: null };
    case CREATE_PAYMENT_FAILURE:
      return { ...state, loading: false, error: action.payload };

    // ---- UPDATE PAYMENT ----
    case UPDATE_PAYMENT_REQUEST:
      return { ...state, updateLoading: true, updateError: null };
    case UPDATE_PAYMENT_SUCCESS:
      return {
        ...state,
        updateLoading: false,
        updatedPayment: action.payload,
        updateError: null,
      };
    case UPDATE_PAYMENT_FAILURE:
      return { ...state, updateLoading: false, updateError: action.payload };

    default:
      return state;
  }
};

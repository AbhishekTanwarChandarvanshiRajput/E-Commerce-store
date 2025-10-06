// orderReducer.js
import {
  GET_ORDERS_REQUEST,
  GET_ORDERS_SUCCESS,
  GET_ORDERS_FAILURE,
  CONFIRMED_ORDER_REQUEST,
  CONFIRMED_ORDER_SUCCESS,
  CONFIRMED_ORDER_FAILURE,
  SHIP_ORDER_REQUEST,
  SHIP_ORDER_SUCCESS,
  SHIP_ORDER_FAILURE,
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
} from "./ActionType";

const initialState = {
  orders: [],         // list of all orders
  loading: false,
  error: "",
  
};

export const adminOrderReducer = (state = initialState, action) => {
  switch (action.type) {
    // ==========================
    // Fetch all orders
    // ==========================
    case GET_ORDERS_REQUEST:
      return { ...state, loading: true, error: null };
    case GET_ORDERS_SUCCESS:
      return { ...state, loading: false, orders: action.payload, error: null };
    case GET_ORDERS_FAILURE:
      return { ...state, loading: false,orders:[], error: action.payload };

    // ==========================
    // Place order
    // ==========================
    case PLACED_ORDER_REQUEST:
      return { ...state, loading: true, placeSuccess: false, error: null };
    case PLACED_ORDER_SUCCESS:
      return { ...state, loading: false, placeSuccess: true, orders: [...state.orders, action.payload], error: null };
    case PLACED_ORDER_FAILURE:
      return { ...state, loading: false, placeSuccess: false, error: action.payload };

    // ==========================
    // Confirm order
    // ==========================
    case CONFIRMED_ORDER_REQUEST:
      return { ...state, loading: true, confirmSuccess: false, error: null };
    case CONFIRMED_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        confirmSuccess: true,
        orders: state.orders.map(order => order._id === action.payload._id ? action.payload : order),
        error: null,
      };
    case CONFIRMED_ORDER_FAILURE:
      return { ...state, loading: false, confirmSuccess: false, error: action.payload };

    // ==========================
    // Ship order
    // ==========================
    case SHIP_ORDER_REQUEST:
      return { ...state, loading: true, shipSuccess: false, error: null };
    case SHIP_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        shipSuccess: true,
        orders: state.orders.map(order => order._id === action.payload._id ? action.payload : order),
        error: null,
      };
    case SHIP_ORDER_FAILURE:
      return { ...state, loading: false, shipSuccess: false, error: action.payload };

    // ==========================
    // Delivered order
    // ==========================
    case DELIVERED_ORDER_REQUEST:
      return { ...state, loading: true, deliveredSuccess: false, error: null };
    case DELIVERED_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        deliveredSuccess: true,
        orders: state.orders.map(order => order._id === action.payload._id ? action.payload : order),
        error: null,
      };
    case DELIVERED_ORDER_FAILURE:
      return { ...state, loading: false, deliveredSuccess: false, error: action.payload };

    // ==========================
    // Cancel order
    // ==========================
    case CANCELED_ORDER_REQUEST:
      return { ...state, loading: true, cancelSuccess: false, error: null };
    case CANCELED_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        cancelSuccess: true,
        orders: state.orders.map(order => order._id === action.payload._id ? action.payload : order),
        error: null,
      };
    case CANCELED_ORDER_FAILURE:
      return { ...state, loading: false, cancelSuccess: false, error: action.payload };

    // ==========================
    // Delete order
    // ==========================
    case DELETE_ORDER_REQUEST:
      return { ...state, loading: true, deleteSuccess: false, error: null };
    case DELETE_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        deleteSuccess: true,
        orders: state.orders.filter(order => order._id !== action.payload),
        error: null,
      };
    case DELETE_ORDER_FAILURE:
      return { ...state, loading: false, deleteSuccess: false, error: action.payload };

    default:
      return state;
  }
};

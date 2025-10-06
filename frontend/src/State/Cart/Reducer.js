import {
  ADD_ITEM_TO_CART_REQUEST,
  ADD_ITEM_TO_CART_SUCCESS,
  ADD_ITEM_TO_CART_FAILURE,
  REMOVE_ITEM_FROM_CART_REQUEST,
  REMOVE_ITEM_FROM_CART_SUCCESS,
  REMOVE_ITEM_FROM_CART_FAILURE,
  UPDATE_ITEM_IN_CART_REQUEST,
  UPDATE_ITEM_IN_CART_SUCCESS,
  UPDATE_ITEM_IN_CART_FAILURE,
  GET_CART_REQUEST,
  GET_CART_SUCCESS,
  GET_CART_FAILURE
} from "./ActionType";

const initialState = {
  cartItems: [],        // array of items
  cart: null,           // full cart with totals
  loading: false,
  error: null,
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_CART_REQUEST:
    case ADD_ITEM_TO_CART_REQUEST:
    case REMOVE_ITEM_FROM_CART_REQUEST:
    case UPDATE_ITEM_IN_CART_REQUEST:
      return { ...state, loading: true, error: null };

    case GET_CART_SUCCESS:
    case ADD_ITEM_TO_CART_SUCCESS:
    case REMOVE_ITEM_FROM_CART_SUCCESS:
    case UPDATE_ITEM_IN_CART_SUCCESS:
      return { 
        ...state, 
        loading: false, 
        cart: action.payload, 
        cartItems: action.payload?.cartItems || [], 
        error: null 
      };

    case GET_CART_FAILURE:
    case ADD_ITEM_TO_CART_FAILURE:
    case REMOVE_ITEM_FROM_CART_FAILURE:
    case UPDATE_ITEM_IN_CART_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

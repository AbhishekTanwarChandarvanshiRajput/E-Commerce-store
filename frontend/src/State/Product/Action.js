import { api, API_BASE_URL } from "../../config/apiConfig";
import {
  FIND_PRODUCTS_REQUEST,
  FIND_PRODUCTS_SUCCESS,
  FIND_PRODUCTS_FAILURE,
  FIND_PRODUCT_BY_ID_REQUEST,
  FIND_PRODUCT_BY_ID_SUCCESS,
  FIND_PRODUCT_BY_ID_FAILURE,
  // Action Types
 DELETE_PRODUCT_REQUEST, DELETE_PRODUCT_SUCCESS ,
 DELETE_PRODUCT_FAILURE ,

 CREATE_PRODUCT_REQUEST,
 CREATE_PRODUCT_SUCCESS,
  CREATE_PRODUCT_FAILURE,

} from "./ActionType";

// ===== FETCH PRODUCTS WITH FILTERS =====
export const findProducts = (reqData) => async (dispatch) => {
  dispatch({ type: FIND_PRODUCTS_REQUEST });

  const {
    colors,
    sizes,
    minPrice,
    maxPrice,
    minDiscount,
    category,
    stock,
    sort,
    pageNumber,
    pageSize,
  } = reqData;

  try {
    // Convert arrays to comma-separated strings for URL
    const colorParam = colors?.length ? colors.join(",") : "";
    const sizeParam = sizes?.length ? sizes.join(",") : "";

    const { data } = await api.get(
      `/api/products?color=${colorParam}&size=${sizeParam}&minPrice=${minPrice || ""}&maxPrice=${maxPrice || ""}&minDiscount=${minDiscount || ""}&category=${category || ""}&stock=${stock || ""}&sort=${sort || ""}&pageNumber=${pageNumber || 1}&pageSize=${pageSize || 10}`
    );

    console.log("Fetched Products Data:", data);

    dispatch({ type: FIND_PRODUCTS_SUCCESS, payload: data });
  } catch (error) {
    console.error("Error fetching products:", error);
    dispatch({ type: FIND_PRODUCTS_FAILURE, payload: error.message });
  }
};

// ===== FETCH PRODUCT BY ID =====
// ===== FETCH PRODUCT BY ID =====
export const findProductsById = (productId) => async (dispatch) => {
  dispatch({ type: FIND_PRODUCT_BY_ID_REQUEST });

  try {
    // Action.js
const { data } = await api.get(`/api/products/id/${productId}`);

    console.log("Fetched product data:", data);
    dispatch({ type: FIND_PRODUCT_BY_ID_SUCCESS, payload: data });
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    dispatch({
      type: FIND_PRODUCT_BY_ID_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const createProduct=(product)=>async(dispatch)=>{
  console.log("create product data",product)
  try {
    dispatch({type:CREATE_PRODUCT_REQUEST})
    const {data}=await api.post(`/api/admin/products`,product);
    console.log("created product,",data)
    dispatch({
      type:CREATE_PRODUCT_SUCCESS,
      payload:data,
    })
  } catch (error) {
    dispatch({
      type: CREATE_PRODUCT_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
}
export const deleteProduct=(productId)=>async(dispatch)=>{
  try {
    dispatch({type:DELETE_PRODUCT_REQUEST})
    const {data}=await api.delete(`${API_BASE_URL}/api/admin/products/${productId}`);
    console.log("delte product",data)
    dispatch({
      type:DELETE_PRODUCT_SUCCESS,
      payload:productId,
    })
  } catch (error) {
    dispatch({
      type: DELETE_PRODUCT_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
}


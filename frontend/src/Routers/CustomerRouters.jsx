import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../customer/pages/HomePages/HomePage'
import Navigation from '../customer/components/navigation/Navigation';
import Footer from '../customer/components/Footer/Footer';
import Product from "../customer/components/Product/Product";
import Cart from '../customer/components/Cart/Cart';
import ProductDetail from '../customer/components/ProductDetail/ProductDetail';
import CheckOut from '../customer/components/Checkout/Checkout';
import Order from '../customer/components/Orderpage/Order';
import OrderDetails from '../customer/components/Orderpage/OrderDetails';
const CustomerRouters = () => {
  return (
    <div>
      <div>
          <Navigation/>
      </div>
      <Routes>
        <Route path='/login' element={<HomePage/>}></Route>
        <Route path='/register' element={<HomePage/>}></Route>
        <Route path='/' element={<HomePage/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/:lavelOne/:lavelTwo/:lavelThree' element={<Product/>}></Route>
          <Route path='/product/:productId' element={<ProductDetail/>}></Route>
           <Route path='/checkout' element={<CheckOut/>}></Route>
           <Route path='/account/order' element={<Order/>}></Route>
           <Route path='/account/order/:orderId' element={<OrderDetails/>}></Route>
           <Route path='/payment/:orderId' element={<OrderDetails/>}></Route>
          
        
      
     
    
      </Routes>
      <div>
        <Footer/>
      </div>
    </div>
  )
}

export default CustomerRouters

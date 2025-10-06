
// import './App.css'
import Navigation from "./customer/components/navigation/Navigation";
import HomePage from "./customer/pages/HomePages/HomePage";
import Footer from "./customer/components/Footer/Footer";
import Product from "./customer/components/Product/Product";
import ProductDetail from "./customer/components/ProductDetail/ProductDetail";
import Cart from "./customer/components/Cart/Cart";

import Order from "./customer/components/Orderpage/Order";
import OrderDetails from "./customer/components/Orderpage/OrderDetails";
import { Route, Routes } from "react-router-dom";
import CustomerRouters from "./Routers/CustomerRouters";
import AdminRouter from "./Routers/AdminRouter";



function App() {
 

  return (
    <>
       <div className="">
        <Routes>
          <Route path="/*" element={<CustomerRouters/>}></Route>
          <Route path="/admin/*" element={<AdminRouter/>}></Route>
          
        </Routes>
       

    
   
</div>
    </>
  )
}
export default App;

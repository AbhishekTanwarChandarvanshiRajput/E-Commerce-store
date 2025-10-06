import { useTheme } from "@mui/material/styles";


import { Box, CssBaseline, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, useMediaQuery } from '@mui/material';
import React, { useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom';
import EmailIcon from '@mui/icons-material/Email';
import InboxIcon from '@mui/icons-material/Inbox';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartTwoToneIcon from '@mui/icons-material/ShoppingCartTwoTone';
import InventoryIcon from '@mui/icons-material/Inventory';
import PersonIcon from '@mui/icons-material/Person';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import AccountBoxIcon from '@mui/icons-material/AccountBox';

import CreateProductForm from "./CreateProductForm";
import ProductsTable from "./ProductsTable";
import OrderTable from "./OrderTable";
import CustomersTable from "./CustomersTable";
import AdminDashboard from "./Dashboard";

const menu=[
    {name:"Dashboard",path:"/admin",icon:<DashboardIcon/>},
    {name:"Products",path:"/admin/products",icon:<InventoryIcon/>},
    {name:"Customers",path:"/admin/customers",icon:<PersonIcon/>},
    {name:"Orders",path:"/admin/orders",icon:<ShoppingCartTwoToneIcon/>},
    {name:"AddProduct",path:"/admin/product/create",icon:<AddShoppingCartIcon/>},
    
]



const Admin = () => {
    const theme=useTheme();
    const isLargeScreen=useMediaQuery(theme.breakpoints.up('lg'));
    const [sideBarVisible,setSideBarVisible]=useState(false);
    const navigate=useNavigate();

    const drawer=(
        <Box
        sx={{
            overflow:"auto",
            display:"flex",
            flexDirection:"column",
            justifyContent:"space-between",
            height:"100%",

        }}
        >
                {/* {isLargeScreen && <Toolbar/>} */}
                <List>
                    {menu.map((item,index)=><ListItem key={item.name} disablePadding onClick={()=>navigate(item.path)}>
                        <ListItemButton>
                            <ListItemIcon>
                              {item.icon}
                            </ListItemIcon>
                            <ListItemText>
                                {item.name}
                            </ListItemText>
                        </ListItemButton>
                    </ListItem>)}
                </List>
                 <List>
                    <ListItem  disablePadding >
                        <ListItemButton>
                            <ListItemIcon>
                              <AccountBoxIcon/>
                            </ListItemIcon>
                            <ListItemText>
                                Account
                            </ListItemText>
                        </ListItemButton>
                    </ListItem>
                </List>

        </Box>
    )

  return (
    <div>
      <div className="relative flex h-[100vh] "> 
        <CssBaseline/>
        <div className="w-15% border border-r-gray-300 h-full fixed top-0">
            {drawer}
        </div>
        <div className="w-85% h-full ml-[12%]">
            <Routes>
                <Route path="/" element={<AdminDashboard/>}></Route>
                <Route path="/product/create" element={<CreateProductForm/>}></Route>
                <Route path="/products" element={<ProductsTable/> }></Route>
                <Route path="/orders" element={<OrderTable/>}></Route>
                <Route path="/customers" element={<CustomersTable/>}></Route>
            </Routes>


        </div>
      </div>
    </div>
  )
}

export default Admin

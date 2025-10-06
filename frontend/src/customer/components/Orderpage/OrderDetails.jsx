import React from 'react'
import AddressCard from '../AddressCard/AddressCard'
import OrderTracker from './OrderTracker'
import { Grid, Box } from '@mui/material'
import { deepPurple } from '@mui/material/colors'
import StarOutlineIcon from '@mui/icons-material/StarOutline' // empty star

const OrderDetails = () => {
  return (
    <div className='px-5 lg:px-20'>
      {/* Delivery Address */}
      <div>
        <h1 className='font-bold text-xl py-7'>Delivery address</h1>
        <AddressCard />
      </div>

      {/* Order Tracker */}
      <div className='py-20'>
        <OrderTracker activeStep={3} />
      </div>

      {/* Full Width Product Cards with spacing */}
      <div className="space-y-5">
        {[1, 1, 1, 1, 1].map((item, index) => (
          <Box
            key={index}
            className="shadow-xl border rounded-lg relative p-5"
          >
            {/* Rate & Review top-right */}
            <Box
              sx={{
                position: "absolute",
                top: 16,
                right: 16,
                display: "flex",
                alignItems: "center",
                color: deepPurple[500],
                cursor: "pointer",
              }}
            >
              <StarOutlineIcon sx={{ fontSize: "2rem", mr: 1 }} />
              <span className="font-medium">Rate & Review Product</span>
            </Box>

            {/* Content: image + details */}
            <Grid container spacing={2} alignItems="flex-start">
              <Grid item xs={12} md={8} container spacing={2}>
                <Grid item xs={6}>
                  <div className="flex items-center space-x-4">
                    <img
                      className="w-[5rem] h-[5rem] object-cover object-top"
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdUkc1_KOaVCD3r1vwBRu8Rx26h7oPSgBGNw&s"
                      alt=""
                    />

                    <div className="space-y-2">
                      <p className="font-semibold">Men slim mid rise</p>
                      <p className="space-x-5 opacity-50 text-xs font-semibold">
                        <span>Color: Pink</span>
                        <span>Size: M</span>
                      </p>
                      <p>Seller: Lineria</p>
                      <p className="font-semibold">&#8377;1099</p>
                    </div>
                  </div>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        ))}
      </div>
    </div>
  )
}

export default OrderDetails

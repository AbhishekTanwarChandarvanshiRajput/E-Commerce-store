import { Grid } from '@mui/material'
import React from 'react'
import AdjustIcon from '@mui/icons-material/Adjust';
import { useNavigate } from 'react-router-dom';

const OrderCard = () => {
    const navigate=useNavigate();
    return (
        <div onClick={()=>navigate(`/account/order/${5}`)} className='p-5 shadow-md  shadow-black hover:shadow-2xl border'>
            <Grid container spacing={2} xs={12} lg={7} sx={{ justifyContent: "space-between",width: "1100px",    margin: "0 auto",}}>
                <Grid item xs={6}>
                    <div className='flex cursor-pointer'>
                        <img className='w-[5rem] h-[5rem] object-cover object-top' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdUkc1_KOaVCD3r1vwBRu8Rx26h7oPSgBGNw&s" alt="" />
                        <div className='ml-5 space-y-2'>
                            <p className='mb-2'>Men Slim mid Rise Black Jeans</p>
                            <p className='opacity-50 text-xs font-semibold '>Size:M</p>
                            <p className='opacity-50 text-xs font-semibold'>Color:Black</p>

                        </div>
                    </div>

                </Grid>
                <Grid item xs={2}>
                    <p>&#8377;1099</p>
                </Grid>
                <Grid item xs={4}>
                    {true && <div><p>
                        <AdjustIcon sx={{width:"15px",height:"15px"}} className='text-green-600 mr-2 text-sm'/>
                       <span>
                            Delivered On March 03
                        </span>
                    </p>
                    <p className='text-xs'>
                        Your Item has been Delivered
                    </p>
                    </div> }
                    {false && <p>
                        <span>
                            Expected Delivery on March 03
                        </span>
                    </p>}
                </Grid>

            </Grid>

        </div>
    )
}

export default OrderCard

import { Button, Grid, TextField } from '@mui/material'
import React from 'react'
import { login } from "../../State/Auth/Action"; 

import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
const LoginForm = () => {
    const dispatch=useDispatch();
   const navigate=useNavigate();
   
    
    const handleSubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const userData = {
    email: data.get("email"),
    password: data.get("password"),
  };
  console.log("Submitting:", userData);  // <-- check this
  dispatch(login(userData));
};

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <Grid container spacing={3} className="flex-wrap">
                     
                    <Grid item xs={12} sx={{width:"500px"}}>
                        <TextField required id='email' name='email' label='Email' fullWidth autoComplete='email' />
                    </Grid>
                    <Grid item xs={12} sm={6} sx={{width:"500px"}}>
                        <TextField required id='password' name='password' label='Password' fullWidth autoComplete='password' />
                    </Grid>
                    <Grid item xs={12} sx={{width:"500px"}} >
                        <Button className='bg-[#9155fd] w-full' type='submit' variant='contained' size='large' sx={{ padding: "0.8rem 0" }} >
                            Login</Button>
                    </Grid>
                </Grid>
            </form>
              <div className="py-3 flex  items-center">
                        <p>if you don't have account ?</p>
                        <Button onClick={()=>navigate("/register")} className=" ml-5" size='small'>Register</Button>
                    </div>
        </div>
    )
}
export default LoginForm
import React, { useEffect } from "react";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUser, register } from "../../State/Auth/Action";


const RegisterForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt");
  const { auth } = useSelector((store) => store);

  // Fetch user if JWT exists
  useEffect(() => {
    if (jwt && !auth.user) {
      dispatch(getUser(jwt));
    }
  }, [jwt, auth.user, dispatch]);

  // Close modal and redirect after successful registration
  useEffect(() => {
    if (auth.user) {
      // Close your modal here if you have a modal state
      // For example: handleClose();
      console.log("Registration successful, user:", auth.user);
      navigate("/"); // redirect to home or dashboard
    }
  }, [auth.user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const userData = {
      firstName: data.get("firstName"),
      lastName: data.get("lastName"),
      email: data.get("email"),
      password: data.get("password"),
    };
    dispatch(register(userData));
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "2rem auto",
        padding: "1.5rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        borderRadius: "10px",
        backgroundColor: "#fff",
      }}
    >
      <form onSubmit={handleSubmit}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          <TextField
            id="firstName"
            name="firstName"
            label="First Name"
            required
            style={{ flex: "1 1 45%" }}
          />
          <TextField
            id="lastName"
            name="lastName"
            label="Last Name"
            required
            style={{ flex: "1 1 45%" }}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <TextField
            id="email"
            name="email"
            label="Email"
            type="email"
            fullWidth
            required
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <TextField
            id="password"
            name="password"
            label="Password"
            type="password"
            fullWidth
            required
          />
        </div>

        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ padding: "0.8rem 0", backgroundColor: "#9155fd", fontWeight: "bold" }}
        >
          Register
        </Button>
      </form>

      <div className="flex justify-center flex-col items-center">
        <div className="py-3 flex items-center">
          <p>Already have an account?</p>
          <Button onClick={() => navigate("/login")} className="ml-5" size="small">
            Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;

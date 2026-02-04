import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
import logo from "../assets/logo.png";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/dashboard");
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <img src={logo} alt="logo" className="logo" />

        <h2>Authentication Dashboard</h2>

        <form onSubmit={handleSubmit}>

          <input name="firstName" placeholder="First Name" onChange={handleChange} />
          <input name="middleName" placeholder="Middle Name" onChange={handleChange} />
          <input name="lastName" placeholder="Last Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />

          <button type="submit">Login</button>

        </form>

      </div>

    </div>
  );
}

export default Login;

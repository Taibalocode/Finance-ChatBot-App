import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ username, password });
      const token = res.data.access_token;
      localStorage.setItem("token", token);
      // navigate to profile after successful login
      navigate("/profile");
    } catch (err) {
      alert("Login failed. Check your credentials.");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
        <button type="submit">Login</button>
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <Link className="link-button" to="/register">Don't have an account? Register</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login({ setUser, setViewComponent }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password
      });

      const loggedInUser = res.data.user;

      // ✅ Save user state
      setUser(loggedInUser);

      // ✅ Switch dashboard based on role
      if (loggedInUser.role === "admin") {
        setViewComponent("admin");
      } else {
        setViewComponent("user");
      }

    } catch (err) {
      console.error("Login error:", err.response?.data || err);
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <form className="form" onSubmit={handleLogin}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;

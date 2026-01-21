// src/App.js
import React, { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import AdminDashboard from "./AdminDashboard"; 
import "./App.css";
import "leaflet/dist/leaflet.css";


function App() {
  const [user, setUser] = useState(null);
  const [viewComponent, setViewComponent] = useState(null); // tracks user/admin dashboard

  return (
    <div className="App">
      {!user ? (
        <div className="auth-container">
          <h1>Pharmacy Online Platform</h1>
          <div className="forms">
            <Register
              setUser={(u) => {
                setUser(u);
                setViewComponent(u.role === "admin" ? "admin" : "user");
              }}
            />
            <Login
              setUser={setUser}
              setViewComponent={setViewComponent} // ✅ Pass this to Login
            />
          </div>
        </div>
      ) : (
        <>
          {/* ✅ Show correct dashboard based on role */}
          {viewComponent === "user" && user ? <Dashboard user={user} /> : null}
          {viewComponent === "admin" && user ? <AdminDashboard user={user} /> : null}
        </>
      )}
    </div>
  );
}

export default App;

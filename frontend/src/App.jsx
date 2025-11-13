import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";

function App() {
  const isAuthenticated = () => localStorage.getItem("token") ? true : false;

  return (
    <BrowserRouter>
      <div style={{ display: "flex" }}>
        {isAuthenticated() && <Sidebar />}
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Navigate to={isAuthenticated() ? "/dashboard" : "/login"} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={isAuthenticated() ? <Dashboard /> : <Navigate to="/login" />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

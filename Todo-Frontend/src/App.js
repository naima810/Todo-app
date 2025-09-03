import React, { useState, useEffect } from "react";
import Todo from "./Todo";
import "./App.css";
import "./login.css";
import Login from "./login";
import { Route, Routes } from "react-router-dom";
import Signup from "./signup";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={isLoggedIn ? <Todo /> : <Login onLogin={handleLoginSuccess} />}
      ></Route>
      <Route path="/signup" element={<Signup />}></Route>
    </Routes>
  );
}

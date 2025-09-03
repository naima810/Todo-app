import react from "react";
import { useState } from "react";
import "./signup.css";

export default function Signup({ onSignup }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleForm = async (e) => {
    e.preventDefault();
    fetch("http://localhost:3000/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.message === "User created successfully") {
          alert("Signup successful! Please log in.");
          window.location.href = "/"; // Redirect to login page
        } else {
          alert(data.message);
        }
      });
  };

  return (
    <div className="signup-div">
      <h1>Sign Up Page</h1>
      <form className="signup-form" onSubmit={handleForm}>
        <label htmlFor="username">Username:</label>
        <br />
        <input
          className="username"
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <label htmlFor="password">Password:</label>
        <br />
        <input
          className="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

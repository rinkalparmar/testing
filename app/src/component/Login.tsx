import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    // Admin credentials
    if (data.email === "admin@gmail.com" && data.password === "admin@123") {
      localStorage.setItem("admin", "true");
      localStorage.setItem("log-user", JSON.stringify({ email: data.email }));
      navigate("/list");
      return;
    }

    const existUser = JSON.parse(localStorage.getItem("user") || "[]");
    const findUser = existUser.find(
      (u: any) => u.email === data.email && u.password === data.password
    );

    if (findUser) {
      localStorage.setItem("log-user", JSON.stringify(findUser));
      localStorage.removeItem("admin");
      navigate("/list");
    } else {
      alert("User not found");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-xl rounded p-6 mt-10">
      <h1 className="text-center text-2xl font-bold mb-4">Login</h1>

      <form onSubmit={handleSubmit}>
        <label className="block mb-2 font-semibold">Email:</label>
        <input
          type="email"
          name="email"
          value={data.email}
          placeholder="Enter Your Email"
          className="w-full p-2 border rounded mb-4"
          onChange={handleInputChange}
        />

        <label className="block mb-2 font-semibold">Password:</label>
        <input
          type="password"
          name="password"
          value={data.password}
          placeholder="Enter Your Password"
          className="w-full p-2 border rounded mb-4"
          onChange={handleInputChange}
        />

        <button
          type="submit"
          className="w-full bg-green-400 py-2 font-bold text-white text-xl"
        >
          Login
        </button>

        <div className="text-end mt-3">
          <Link to="/signup" className="text-blue-500">
            Create an account
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;

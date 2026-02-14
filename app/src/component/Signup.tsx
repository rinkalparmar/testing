import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function signup() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    address: "",
    mobile: "",
    gender: "",
    city: "",
    password: "",
  });

  const handleInput = (e: any) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((pre) => ({ ...pre, [name]: value }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const existUser = JSON.parse(localStorage.getItem("user") || "[]");

    const newid = existUser.length + 1;
    const newUser = {
      id: newid,
      ...data,
    };

    existUser.push(newUser);

    localStorage.setItem("user", JSON.stringify(existUser));
    setData({
      name: "",
      email: "",
      address: "",
      mobile: "",
      gender: "",
      city: "",
      password: "",
    });
    navigate("/login");

    console.log("data======", data);
  };

  return (
    <>
      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded p-6 mt-10">
        <h1 className="text-center text-2xl font-bold mb-4">Signup</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="name" className="block mb-2 font-semibold">
            Name:
          </label>
          <input
            type="text"
            name="name"
            value={data.name}
            placeholder="Enter Your Name"
            className="w-full p-2 border rounded mb-4"
            onChange={handleInput}
          />

          <label htmlFor="name" className="block mb-2 font-semibold">
            Email:
          </label>
          <input
            type="email"
            name="email"
            value={data.email}
            placeholder="Enter Your Email"
            className="w-full p-2 border rounded mb-4"
            onChange={handleInput}
          />

          <label htmlFor="name" className="block mb-2 font-semibold">
            address:
          </label>
          <textarea
            name="address"
            cols={5}
            rows={3}
            value={data.address}
            placeholder="Enter Your Address"
            className="w-full p-2 border rounded mb-4"
            onChange={handleInput}
          />

          <label htmlFor="name" className="block mb-2 font-semibold">
            Mobile No:
          </label>
          <input
            type="number"
            name="mobile"
            value={data.mobile}
            placeholder="Enter Your Mobile No"
            className="w-full p-2 border rounded mb-4"
            onChange={handleInput}
          />

          <label htmlFor="gender" className="block mb-2 font-semibold">
            Gender:
          </label>
          <div className="flex gap-4 mb-4">
            <input
              type="radio"
              name="gender"
              value="male"
              onChange={handleInput}
              checked={data.gender === "male"}
            />{" "}
            male
            <input
              type="radio"
              name="gender"
              value="female"
              onChange={handleInput}
              checked={data.gender === "female"}
            />{" "}
            female
          </div>

          <label htmlFor="city" className="block mb-2 font-semibold">
            City:
          </label>
          <select
            name="city"
            className=" w-full border mb-4 p-2 rounded"
            onChange={handleInput}
            value={data.city}
          >
            <option value="">Select City</option>
            <option value="surat">surat</option>
            <option value="mumbai">mumbai</option>
            <option value="goa">goa</option>
            <option value="rajkot">rajkot</option>
          </select>

          {/* <label htmlFor="role" className="block mb-2 font-semibold">Role:</label>
         <select className=" w-full border mb-4 p-2 rounded">
          <option value="">Select Role</option>
          <option value="user">user</option>
          <option value="admin">admin</option>
         </select> */}

          <label htmlFor="password" className="block mb-2 font-semibold">
            Password:
          </label>
          <input
            type="password"
            name="password"
            value={data.password}
            placeholder="Enter Your Password"
            className="w-full p-2 border rounded mb-4"
            onChange={handleInput}
          />

          <button
            type="submit"
            className="w-full bg-green-400 py-2 font-bold text-white text-xl"
          >
            Sign Up
          </button>

          <div className="text-end mt-3">
            <Link to="/" className="text-blue-500">
              login
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}

export default signup;

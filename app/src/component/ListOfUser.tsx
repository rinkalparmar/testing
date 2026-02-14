import React, { useEffect, useState } from "react";

function ListOfUser() {
  interface User {
    id: number;
    name: string;
    email: string;
    address: string;
    mobile: string;
    gender: string;
    city: string;
  }

  const [users, setUsers] = useState<User[]>([]);
  const [edit, setEdit] = useState<number | null>(null);
  const [data, setData] = useState({
    name: "",
    email: "",
    address: "",
    mobile: "",
    gender: "",
    city: "",
    password: "",
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("user") || "[]");
    console.log(savedUsers);
    setUsers(savedUsers);
  }, []);

  const handleDelete = (id: number) => {
    const findUser = users.filter((user: User) => user.id !== id);
    setUsers(findUser);
    localStorage.setItem("user", JSON.stringify(findUser));
  };

  const handleInput = (e: any) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((pre) => ({ ...pre, [name]: value }));
  };

  const handleSave = (e: any) => {
    e.preventDefault();

    if (edit === null) return;

    const updateUser = users.map((user) =>
      user.id === edit ? { ...user, ...data } : user
    );

    localStorage.setItem("user", JSON.stringify(updateUser));

    setUsers(updateUser);
    setData({
      name: "",
      email: "",
      address: "",
      mobile: "",
      gender: "",
      city: "",
      password: "",
    });
    setShowForm(false);
    setEdit(null);
  };

  const handleUpdate = (id: number) => {
    const findUser = users?.find((user) => user?.id === id);
    if (!findUser) return;
    setData({
      name: findUser?.name,
      email: findUser?.email,
      address: findUser?.address,
      mobile: findUser?.mobile,
      gender: findUser?.gender,
      city: findUser?.city,
      password: "",
    });
    setEdit(id);
    setShowForm(true);
  };

  return (
    <>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4 text-center mt-10">User Data</h1>

        <table className="w-full border border-gray-400 text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Id</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Address</th>
              <th className="p-2 border">Mobile</th>
              <th className="p-2 border">Gender</th>
              <th className="p-2 border">City</th>
              <th className="p-2 border" colSpan={2}>
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={index} className="border">
                <td className="p-2 border">{user.id}</td>
                <td className="p-2 border">{user.name}</td>
                <td className="p-2 border">{user.email}</td>
                <td className="p-2 border">{user.address}</td>
                <td className="p-2 border">{user.mobile}</td>
                <td className="p-2 border">{user.gender}</td>
                <td className="p-2 border">{user.city}</td>
                <td className="p-2 border">
                  <button
                    className="bg-green-400 p-2"
                    onClick={() => handleUpdate(user.id)}
                  >
                    Edit
                  </button>
                </td>
                <td className="p-2 border">
                  <button
                    className="bg-red-400 p-2"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="max-w-2xl mx-auto bg-white shadow-xl rounded p-6 mt-10">
          <h1 className="text-center text-2xl font-bold mb-4">Update </h1>
          <form onSubmit={handleSave}>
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
              Update
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default ListOfUser;

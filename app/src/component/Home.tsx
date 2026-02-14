import React, { useEffect, useState } from "react";

function Home() {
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

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("user") || "[]");
    console.log(savedUsers);
    setUsers(savedUsers);
  }, []);

  return (
    <>
      <h1 className="font-bold text-4xl mt-10 text-center">Welcome Admin</h1>
      <div className="flex  gap-5 justify-center">
        <p className="font-semibold text-2xl text-center mt-20 bg-amber-300 p-4">
          Total User:{" "}{users.length}
        </p>
        <p className="font-semibold text-2xl text-center mt-20 p-4 bg-green-400">
          Total Active Account:{" "}{users.length}
        </p>
        <p className="font-semibold text-2xl text-center mt-20 p-4 bg-red-400">
          Total InActive Account:{" "}{users.length}
        </p>
      </div>
    </>
  );
}

export default Home;

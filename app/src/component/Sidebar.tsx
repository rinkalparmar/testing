import React, { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = JSON.parse(localStorage.getItem("admin") || "false");
    if (checkAdmin) {
      setIsAdmin(true);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("log-user");
    navigate("/login");
  };

  return (
    <div className="flex h-screen">
      <div
        className={`bg-gray-800 text-white p-4 pt-[30px] space-y-10 ${
          isOpen ? "w-64" : "w-16"
        }`}
      >
        <nav className="flex flex-col mt-4 space-y-4">
          {isAdmin ? (
            <>
              <Link to="/list" className="hover:bg-gray-700 p-2 rounded">
                Users
              </Link>
              <Link to="/dashboard" className="hover:bg-gray-700 p-2 rounded">
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="hover:bg-gray-700 p-2 rounded text-left w-full"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/list" className="hover:bg-gray-700 p-2 rounded">
                Dashboard
              </Link>
              <Link to="/list" className="hover:bg-gray-700 p-2 rounded">
                Users
              </Link>
              <Link to="/list" className="hover:bg-gray-700 p-2 rounded">
                Settings
              </Link>
              <button
                onClick={logout}
                className="hover:bg-gray-700 p-2 rounded text-left w-full"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </div>
    </div>
  );
}

export default Sidebar;

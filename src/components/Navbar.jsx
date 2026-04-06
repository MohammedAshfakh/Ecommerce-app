import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {

  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    const admin = localStorage.getItem("isAdmin") === "true";

    setUser(u);
    setIsAdmin(admin);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isAdmin");
    window.location.href = "/";
  };

  return (
    <nav className="bg-blue-900 text-white px-6 py-3 flex justify-between items-center">

      {/* LOGO */}
      <h1 className="text-xl font-bold">QueensChoice2026 👑</h1>

      <div className="flex items-center gap-4">

        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>

        {/* 🔥 ADMIN MENU */}
        {isAdmin && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin-products">Products</Link>
            <Link to="/admin-settings">Settings</Link>
          </>
        )}

        {/* 🔥 USER DROPDOWN */}
        {user && !isAdmin && (
          <div className="relative">

            <button
              onClick={() => setOpen(!open)}
              className="bg-white text-black px-3 py-1 rounded"
            >
              👤 {user.name}
            </button>

            {open && (
              <div className="absolute right-0 mt-2 bg-white text-black rounded shadow w-40">

                <Link
                  to="/user-settings"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  ⚙️ Settings
                </Link>

                <button
                  onClick={logout}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  🚪 Logout
                </button>

              </div>
            )}

          </div>
        )}

        {/* 🔥 ADMIN NAME */}
        {isAdmin && (
          <span className="bg-white text-black px-3 py-1 rounded">
            👑 Admin
          </span>
        )}

        {/* 🔥 LOGIN / LOGOUT */}
        {!user && !isAdmin ? (
          <Link
            to="/login"
            className="bg-green-500 px-3 py-1 rounded"
          >
            Login
          </Link>
        ) : (
          <button
            onClick={logout}
            className="bg-red-500 px-3 py-1 rounded"
          >
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

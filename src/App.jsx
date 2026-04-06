import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// COMPONENTS
import Navbar from "./components/Navbar";

// PAGES
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import UserSettings from "./pages/UserSettings";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import AdminProducts from "./pages/AdminProducts";
import AdminSettings from "./pages/AdminSettings";

function App() {

  const isAdmin = localStorage.getItem("admin") === "true";

  return (
    <Router>

      {/* NAVBAR */}
      <Navbar />

      <Routes>

        {/* USER ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />   {/* 🔥 FIXED */}
        <Route path="/cart" element={<Cart />} />

        {/* ADMIN LOGIN */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* PROTECTED ADMIN ROUTES */}
        <Route
          path="/admin"
          element={isAdmin ? <Admin /> : <Navigate to="/admin-login" />}
        />

        <Route
          path="/admin-products"
          element={isAdmin ? <AdminProducts /> : <Navigate to="/admin-login" />}
        />
	
	 <Route path="/user-settings" element={<UserSettings />} />
        <Route
          path="/admin-settings"
          element={isAdmin ? <AdminSettings /> : <Navigate to="/admin-login" />}
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>

    </Router>
  );
}

export default App;

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      u => u.email === form.email && u.password === form.password
    );

    if (!user) {
      alert("Invalid credentials ❌");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));
    window.location.href = "/";
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow w-96">

        <h2 className="text-xl font-bold mb-4">Login</h2>

        <input name="email" placeholder="Email"
          className="border p-2 w-full mb-2"
          onChange={handleChange} />

        <input name="password" type="password" placeholder="Password"
          className="border p-2 w-full mb-2"
          onChange={handleChange} />

        <button className="bg-green-500 text-white w-full py-2 mb-3">
          Login
        </button>

        {/* 🔥 FORGOT PASSWORD */}
        <p
          onClick={() => alert("Use settings page to reset password")}
          className="text-red-500 cursor-pointer text-sm mb-2"
        >
          Forgot Password?
        </p>

        <p className="text-sm">
          New user? <Link to="/signup" className="text-blue-600">Signup</Link>
        </p>

      </form>
    </div>
  );
}

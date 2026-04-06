import { useState } from "react";
import siteConfig from "../config";

export default function AdminLogin() {

  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      form.email === siteConfig.admin.email &&
      form.password === siteConfig.admin.password
    ) {
      localStorage.setItem("isAdmin", "true");
      window.location.href = "/admin";
    } else {
      alert("Invalid admin credentials ❌");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">

      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow">

        <h2 className="text-xl mb-4">Admin Login</h2>

        <input
          placeholder="Email"
          className="border p-2 mb-2 w-full"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 mb-2 w-full"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="bg-green-500 text-white w-full py-2">
          Login
        </button>

      </form>

    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    pincode: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    if (form.pincode.length !== 6) {
      alert("Invalid pincode ❌");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (
      users.find(
        (u) => u.email.trim().toLowerCase() === form.email.trim().toLowerCase()
      )
    ) {
      alert("User already exists ❌");
      return;
    }

    const newUser = {
      name: form.name,
      email: form.email.trim().toLowerCase(),
      password: form.password,
      pincode: form.pincode,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    localStorage.setItem("user", JSON.stringify(newUser));
    localStorage.removeItem("admin");

    alert("Signup successful ✅");
    window.location.href = "/";
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Create Account ✨
        </h2>

        <input
          name="name"
          placeholder="Full Name"
          className="border p-2 w-full mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          className="border p-2 w-full mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="pincode"
          placeholder="Pincode"
          className="border p-2 w-full mb-4 rounded"
          onChange={handleChange}
          required
        />

        <button className="bg-pink-500 text-white w-full py-2 rounded hover:bg-pink-600">
          Signup
        </button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

import { useEffect, useState } from "react";

export default function UserSettings() {

  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    font: "sans-serif"
  });

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    const all = JSON.parse(localStorage.getItem("users")) || [];

    setUser(u);
    setUsers(all);

    if (u) {
      setForm({
        email: u.email,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
        font: u.font || "sans-serif"
      });
    }
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const updateProfile = () => {

    if (form.currentPassword !== user.password) {
      alert("Wrong current password ❌");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    const updatedUsers = users.map(u =>
      u.email === user.email
        ? { ...u, password: form.newPassword, font: form.font }
        : u
    );

    const updatedUser = {
      ...user,
      password: form.newPassword,
      font: form.font
    };

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("user", JSON.stringify(updatedUser));

    // APPLY FONT
    document.body.style.fontFamily = form.font;

    alert("Updated successfully ✅");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-6">User Settings</h1>

      <div className="bg-white p-6 rounded shadow max-w-md">

        <input value={form.email} disabled
          className="border p-2 w-full mb-3 bg-gray-100" />

        <input
          name="currentPassword"
          type="password"
          placeholder="Current Password"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

        <input
          name="newPassword"
          type="password"
          placeholder="New Password"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

        {/* FONT */}
        <select
          name="font"
          value={form.font}
          onChange={handleChange}
          className="border p-2 w-full mb-4"
        >
          <option value="sans-serif">Default</option>
          <option value="serif">Serif</option>
          <option value="monospace">Mono</option>
          <option value="cursive">Cursive</option>
        </select>

        <button
          onClick={updateProfile}
          className="bg-blue-600 text-white w-full py-2"
        >
          Update
        </button>

      </div>

    </div>
  );
}

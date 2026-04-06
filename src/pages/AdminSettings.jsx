import { useState, useEffect } from "react";

export default function AdminSettings() {

  // 🔥 SITE CONFIG STATE
  const [config, setConfig] = useState({
    name: "",
    instagram: "",
    whatsapp: "",
    logo: ""
  });

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "blue");
  const [users, setUsers] = useState([]);

  // 🔄 LOAD DATA
  useEffect(() => {
    const savedConfig = JSON.parse(localStorage.getItem("siteConfig"));

    if (savedConfig) {
      setConfig(savedConfig);
    } else {
      setConfig({
        name: "QueensChoice2026",
        instagram: "https://instagram.com/",
        whatsapp: "https://wa.me/",
        logo: ""
      });
    }

    const data = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(data);
  }, []);

  // 🎨 CHANGE THEME
  const changeTheme = (color) => {
    setTheme(color);
    localStorage.setItem("theme", color);
  };

  // ✏️ HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setConfig({ ...config, [e.target.name]: e.target.value });
  };

  // 💾 SAVE SETTINGS
  const handleSave = () => {
    localStorage.setItem("siteConfig", JSON.stringify(config));
    alert("Settings Updated ✅");
  };

  // ❌ DELETE USER
  const deleteUser = (email) => {
    const updated = users.filter((u) => u.email !== email);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        ⚙️ Admin Settings
      </h1>

      {/* 🌐 WEBSITE SETTINGS */}
      <div className="bg-white p-6 rounded shadow mb-6">

        <h2 className="text-xl mb-4 font-semibold">
          🌐 Website Settings
        </h2>

        <input
          name="name"
          placeholder="Website Name"
          value={config.name}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          name="instagram"
          placeholder="Instagram Link"
          value={config.instagram}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          name="whatsapp"
          placeholder="WhatsApp Link"
          value={config.whatsapp}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          name="logo"
          placeholder="Logo URL"
          value={config.logo}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <button
          onClick={handleSave}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Save Website Settings
        </button>

      </div>

      {/* 🎨 THEMES (12 OPTIONS) */}
      <div className="bg-white p-6 rounded shadow mb-6">

        <h2 className="text-xl mb-4 font-semibold">
          🎨 Theme Selection
        </h2>

        <div className="grid grid-cols-3 gap-3">

          <button onClick={() => changeTheme("blue")} className="bg-blue-600 text-white p-2 rounded">Blue</button>
          <button onClick={() => changeTheme("dark")} className="bg-black text-white p-2 rounded">Dark</button>
          <button onClick={() => changeTheme("pink")} className="bg-pink-500 text-white p-2 rounded">Pink</button>
          <button onClick={() => changeTheme("green")} className="bg-green-600 text-white p-2 rounded">Green</button>
          <button onClick={() => changeTheme("purple")} className="bg-purple-600 text-white p-2 rounded">Purple</button>
          <button onClick={() => changeTheme("red")} className="bg-red-600 text-white p-2 rounded">Red</button>
          <button onClick={() => changeTheme("yellow")} className="bg-yellow-400 text-black p-2 rounded">Yellow</button>
          <button onClick={() => changeTheme("orange")} className="bg-orange-500 text-white p-2 rounded">Orange</button>
          <button onClick={() => changeTheme("teal")} className="bg-teal-600 text-white p-2 rounded">Teal</button>
          <button onClick={() => changeTheme("indigo")} className="bg-indigo-600 text-white p-2 rounded">Indigo</button>
          <button onClick={() => changeTheme("gray")} className="bg-gray-700 text-white p-2 rounded">Gray</button>
          <button onClick={() => changeTheme("gold")} className="bg-yellow-600 text-white p-2 rounded">Gold</button>

        </div>

      </div>

      {/* 👤 USERS */}
      <div className="bg-white p-6 rounded shadow">

        <h2 className="text-xl mb-4 font-semibold">
          👤 Users
        </h2>

        {users.length === 0 && <p>No users found</p>}

        {users.map((u, i) => (
          <div key={i} className="flex justify-between border-b py-2">

            <span>
              {u.name} ({u.email})
            </span>

            <button
              onClick={() => deleteUser(u.email)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

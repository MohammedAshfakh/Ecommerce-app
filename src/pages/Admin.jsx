import { useEffect, useState } from "react";

export default function Admin() {

  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");

    if (isAdmin === "true") {
      setAllowed(true);
    } else {
      window.location.href = "/admin-login";
    }
  }, []);

  if (!allowed) return null;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const visitors = localStorage.getItem("visitors") || 0;

  const delivered = orders.filter(o => o.status === "delivered");

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">👑 Admin Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4">

        <Card title="Users" value={users.length} />
        <Card title="Visitors" value={visitors} />
        <Card title="Cart Items" value={cart.length} />
        <Card title="Products" value={products.length} />
        <Card title="Orders" value={orders.length} />
        <Card title="Delivered" value={delivered.length} />

      </div>

    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-lg">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

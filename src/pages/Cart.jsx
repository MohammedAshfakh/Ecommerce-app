import { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-4">Cart 🛒</h2>

      {cart.map((item, i) => (
        <div key={i} className="border p-3 mb-2 flex justify-between">
          <span>{item.name} - ₹{item.price}</span>

          <button
            onClick={() => removeItem(i)}
            className="bg-red-500 text-white px-2"
          >
            Delete
          </button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button className="bg-green-500 text-white px-4 py-2 mt-3">
        Buy Now
      </button>
    </div>
  );
}

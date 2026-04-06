import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {

  const [products, setProducts] = useState([]);

  // 🔥 VISITOR COUNT
  useEffect(() => {
    let count = Number(localStorage.getItem("visitors") || 0);
    localStorage.setItem("visitors", count + 1);
  }, []);

  // LOAD PRODUCTS
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(data);
  }, []);

  // ADD TO CART
  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart 🛒");
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* 🔥 HERO SECTION */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-center py-16">

        <h1 className="text-4xl font-bold mb-3">
          QueensChoice2026 👑
        </h1>

        <p className="text-lg">
          Premium Jewellery & Sarees Collection ✨
        </p>

      </div>

      {/* 🔥 PRODUCTS */}
      <div className="p-6">

        <h2 className="text-2xl font-bold mb-6">
          🛍️ Trending Products
        </h2>

        {products.length === 0 ? (
          <p className="text-gray-500">
            No products available. Add from admin panel.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">

            {products.map((p) => (

              <div
                key={p.id}
                className="bg-white rounded shadow hover:shadow-lg transition p-4"
              >

                {/* IMAGE */}
                {p.image && (
                  <img
                    src={p.image}
                    alt=""
                    className="w-full h-48 object-cover rounded mb-2"
                  />
                )}

                {/* VIDEO */}
                {!p.image && p.video && (
                  <video
                    src={p.video}
                    controls
                    className="w-full h-48 mb-2"
                  />
                )}

                <h3 className="font-bold text-lg">{p.name}</h3>

                <p className="text-green-600 font-semibold">
                  ₹ {p.price}
                </p>

                <p className="text-sm text-gray-500 mb-2">
                  {p.shipping == 0
                    ? "Free Delivery 🚚"
                    : `Shipping ₹${p.shipping}`}
                </p>

                {/* BUTTONS */}
                <div className="flex gap-2 mt-3">

                  <button
                    onClick={() => addToCart(p)}
                    className="bg-blue-600 text-white px-3 py-1 rounded w-full"
                  >
                    Add to Cart
                  </button>

                  <Link
                    to={`/product/${p.id}`}
                    className="bg-black text-white px-3 py-1 rounded w-full text-center"
                  >
                    View
                  </Link>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

import { useState } from "react";

export default function ProductDetails() {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));

  const [main, setMain] = useState(product.image);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart ✅");
  };

  return (
    <div className="p-6 grid md:grid-cols-2 gap-10">

      <div>
        <img src={main} className="w-full rounded shadow-lg" />

        <div className="flex gap-3 mt-4">
          {product.images?.map((img, i) => (
            <img
              key={i}
              src={img}
              onClick={() => setMain(img)}
              className="w-20 h-20 border cursor-pointer"
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold">{product.name}</h2>
        <p className="text-green-600 text-xl mt-2">₹{product.price}</p>

        <button
          onClick={addToCart}
          className="mt-5 bg-blue-500 text-white px-6 py-2 rounded"
        >
          Add to Cart
        </button>

        <button
          onClick={() => (window.location.href = "/address")}
          className="mt-3 bg-green-500 text-white px-6 py-2 rounded"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

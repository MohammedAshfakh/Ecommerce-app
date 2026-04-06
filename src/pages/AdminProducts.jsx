import { useState, useEffect } from "react";

export default function AdminProducts() {

  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    shipping: "",
    image: "",
    video: ""
  });

  const [imageFile, setImageFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(data);
  }, []);

  // HANDLE TEXT INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // HANDLE FILE UPLOAD
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageFile(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setVideoFile(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // ADD PRODUCT
  const addProduct = () => {

    const finalImage = imageFile || form.image;
    const finalVideo = videoFile || form.video;

    // 🔴 VALIDATION
    if (!form.name || !form.price) {
      alert("Name & Price required ❌");
      return;
    }

    if (!finalImage && !finalVideo) {
      alert("Upload Image or Video ❌");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: form.name,
      price: form.price,
      shipping: form.shipping || 0,
      image: finalImage || "",
      video: finalVideo || ""
    };

    const updated = [...products, newProduct];

    localStorage.setItem("products", JSON.stringify(updated));
    setProducts(updated);

    // RESET
    setForm({
      name: "",
      price: "",
      shipping: "",
      image: "",
      video: ""
    });

    setImageFile(null);
    setVideoFile(null);

    alert("Product Added ✅");
  };

  // DELETE PRODUCT
  const deleteProduct = (id) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">📦 Product Management</h1>

      {/* ADD PRODUCT FORM */}
      <div className="bg-white p-6 rounded shadow max-w-lg mb-6">

        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <input
          name="price"
          placeholder="Price ₹"
          value={form.price}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <input
          name="shipping"
          placeholder="Shipping Fee (₹) (0 = Free)"
          value={form.shipping}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        {/* IMAGE URL */}
        <input
          name="image"
          placeholder="Image URL (optional)"
          value={form.image}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        {/* VIDEO URL */}
        <input
          name="video"
          placeholder="Video URL (optional)"
          value={form.video}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        {/* FILE UPLOAD */}
        <div className="mb-3">
          <label className="block mb-1">Upload Image</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </div>

        <div className="mb-3">
          <label className="block mb-1">Upload Video</label>
          <input type="file" accept="video/*" onChange={handleVideoUpload} />
        </div>

        <button
          onClick={addProduct}
          className="bg-green-600 text-white w-full py-2 rounded"
        >
          Add Product
        </button>

      </div>

      {/* PRODUCT LIST */}
      <div className="grid md:grid-cols-3 gap-4">

        {products.map(p => (
          <div key={p.id} className="bg-white p-4 rounded shadow">

            {/* IMAGE */}
            {p.image && (
              <img src={p.image} alt="" className="w-full h-40 object-cover mb-2 rounded" />
            )}

            {/* VIDEO */}
            {p.video && (
              <video src={p.video} controls className="w-full mb-2" />
            )}

            <h2 className="font-bold">{p.name}</h2>
            <p>₹ {p.price}</p>
            <p className="text-sm text-gray-500">
              Shipping: {p.shipping == 0 ? "Free" : `₹${p.shipping}`}
            </p>

            <button
              onClick={() => deleteProduct(p.id)}
              className="bg-red-500 text-white w-full mt-2 py-1 rounded"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

import { useState } from "react";

export default function Address() {
  const [data, setData] = useState({});

  const fetchPin = async (pin) => {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
    const d = await res.json();

    if (d[0].Status === "Success") {
      const info = d[0].PostOffice[0];
      setData(info);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow">

      <input placeholder="Name" className="border p-2 w-full mb-2" />
      <input placeholder="Mobile" className="border p-2 w-full mb-2" />
      <textarea placeholder="Address" className="border p-2 w-full mb-2" />

      <input
        placeholder="Pincode"
        className="border p-2 w-full mb-2"
        onChange={(e) => fetchPin(e.target.value)}
      />

      <p>{data.District}</p>
      <p>{data.State}</p>
      <p>{data.Country}</p>

      <button className="bg-green-500 text-white px-4 py-2 mt-3">
        Place Order
      </button>
    </div>
  );
}

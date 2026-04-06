import { useState } from "react";

export default function Checkout() {
  const [form, setForm] = useState({});

  const fetchPin = async (pin) => {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
    const data = await res.json();

    if (data[0].Status === "Success") {
      const post = data[0].PostOffice[0];

      setForm((prev) => ({
        ...prev,
        town: post.District,
        state: post.State,
        country: post.Country,
      }));
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Address 📍</h2>

      <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Door No" onChange={e=>setForm({...form,door:e.target.value})}/>
      <input placeholder="Address" onChange={e=>setForm({...form,address:e.target.value})}/>

      <input
        placeholder="Pincode"
        onChange={(e)=>{
          setForm({...form,pincode:e.target.value});
          fetchPin(e.target.value);
        }}
      />

      <input value={form.town||""} placeholder="Town" readOnly/>
      <input value={form.state||""} placeholder="State" readOnly/>
      <input value={form.country||""} placeholder="Country" readOnly/>

      <button className="bg-blue-500 text-white px-4 py-2 mt-3 rounded">
        Continue Payment
      </button>
    </div>
  );
}

import { useEffect, useState } from "react";
import { db, auth } from "../services/firebase";
import { collection, onSnapshot } from "firebase/firestore";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!auth.currentUser) return;

    const unsub = onSnapshot(collection(db, "orders"), (snap) => {
      const data = snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(o => o.user === auth.currentUser.email);

      setOrders(data);
    });

    return () => unsub();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">My Orders 📦</h2>

      {orders.map(o => (
        <div key={o.id} className="bg-white p-3 mb-2 rounded shadow">
          <p>{o.product.name}</p>
          <p className="text-sm">{o.address}</p>
          <p className="text-sm font-bold">{o.status}</p>
        </div>
      ))}
    </div>
  );
}

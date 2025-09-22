import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function DashboardPage() {
  const { user, token } = useContext(AuthContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/public/product")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="mt-5 p-5">
      <h1 className="text-2xl">Welcome, {user}</h1>
      <h2 className="mt-4 text-xl">Available Products:</h2>
      <ul>
        {products.map(p => (
          <li key={p.id}>{p.name} - {p.status}</li>
        ))}
      </ul>
    </div>
  );
}

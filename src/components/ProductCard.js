import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function ProductCard({ product, onBorrow }) {
  const { user, token } = useContext(AuthContext);

  const handleBorrow = () => {
    if (!user) {
      alert("Please login to borrow a product");
      return;
    }
    onBorrow(product.id);
  };

  return (
    <div className="border rounded-lg shadow p-4 flex flex-col justify-between w-60">
      <h2 className="text-xl font-bold mb-2">{product.name}</h2>
      <p>Status: <span className={product.status === "AVAILABLE" ? "text-green-600" : "text-red-600"}>{product.status}</span></p>
      <button
        onClick={handleBorrow}
        disabled={product.status !== "AVAILABLE"}
        className={`mt-4 p-2 rounded ${product.status === "AVAILABLE" ? "bg-blue-500 text-white hover:bg-blue-600" : "bg-gray-400 text-gray-700 cursor-not-allowed"}`}
      >
        Borrow
      </button>
    </div>
  );
}

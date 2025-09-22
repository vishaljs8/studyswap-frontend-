import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function ProductsPage() {
  const { token } = useContext(AuthContext);
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:8080/user/create-prd", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
      body: JSON.stringify({ name }),
    });
    alert("Product created");
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center mt-10 gap-2">
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Product name" />
      <button type="submit" className="bg-blue-500 text-white p-2 mt-2">Add Product</button>
    </form>
  );
}

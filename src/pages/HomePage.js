import React, { useEffect, useState, useContext } from "react";
import ProductCard from "../components/ProductCard";
import { AuthContext } from "../context/AuthContext";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const { user, token } = useContext(AuthContext);

  useEffect(() => {
    fetch("http://localhost:8080/public/product")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const handleBorrow = async (productId) => {
    if (!user || !token) {
      alert("Please login to borrow products.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8080/booking/borrow/${productId}/${user}`, {
        method: "POST",
        headers: { "Authorization": "Bearer " + token }
      });

      if (res.ok) {
        alert("Product borrowed successfully!");
        // Refresh products
        const updated = await fetch("http://localhost:8080/public/product").then(r => r.json());
        setProducts(updated);
      } else {
        alert("Failed to borrow product");
      }
    } catch (error) {
      console.error(error);
      alert("

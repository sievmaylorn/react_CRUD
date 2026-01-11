import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import AddPro from "./AddPro";
import EditPro from "./EditPro";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Root() {
  // Initial products with IDs starting from 1
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 1200, desc: "High-performance" },
    { id: 2, name: "Phone", price: 700, desc: "Latest smartphone with OLED" },
    { id: 3, name: "Tablet", price: 500, desc: "Portable and lightweight" },
  ]);

  // Next ID should start from the last product's ID + 1
  const [nextId, setNextId] = useState(products.length + 1);

  // Add product
  const addProduct = (name, price, desc) => {
    setProducts([...products, { id: nextId, name, price, desc }]);
    setNextId(nextId + 1); // Increment for next new product
  };

  // Edit product
  const editProduct = (id, name, price, desc) => {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, name, price, desc } : p))
    );
  };

  // Delete product
  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<App products={products} deleteProduct={deleteProduct} />}
        />
        <Route path="/add" element={<AddPro addProduct={addProduct} />} />
        <Route
          path="/edit/:id"
          element={<EditPro products={products} editProduct={editProduct} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

// Render the Root component
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);

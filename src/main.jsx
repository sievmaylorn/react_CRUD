import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import AddPro from "./AddPro";
import EditPro from "./EditPro";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Root() {
  const [products, setProducts] = useState([
    { name: "Laptop", price: 1200, desc: "High-performance" },
    { name: "Phone", price: 700, desc: "Latest smartphone with OLED." },
   
  ]);

  const addProduct = (name, price, desc) => {
    setProducts([...products, { name, price, desc }]);
  };

  const editProduct = (index, name, price, desc) => {
    const updated = [...products];
    updated[index] = { name, price, desc };
    setProducts(updated);
  };

  const deleteProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App products={products} deleteProduct={deleteProduct} />} />
        <Route path="/add/" element={<AddPro addProduct={addProduct} />} />
        <Route path="/edit/:id" element={<EditPro products={products} editProduct={editProduct} />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
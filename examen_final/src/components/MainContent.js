import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MainContent.css";

const MainContent = () => {
  const [products, setProducts] = useState([]);

  // Obtener productos activos desde la API
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/smartphones")
      .then((response) => {
        const activeProducts = response.data.filter((product) => product.estado === "activo");
        setProducts(activeProducts);
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  return (
    <main className="main-content">
      <h1>Productos Activos</h1>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.foto} // Asegúrate de que la URL de la imagen sea correcta
              alt={product.marca + " " + product.modelo}
              className="product-image"
            />
            <h2>{product.marca} {product.modelo}</h2>
            <p><strong>Precio:</strong> ${product.precio}</p>
          </div>
        ))}
      </div>
    </main>
  );
};

export default MainContent;

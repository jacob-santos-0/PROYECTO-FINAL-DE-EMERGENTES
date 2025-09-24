import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Productos.css"; // Asegúrate de que el archivo esté correctamente importado

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Obtener los productos de la base de datos
    axios
      .get("http://127.0.0.1:8000/api/smartphones")
      .then((response) => {
        setProductos(response.data.filter((producto) => producto.estado === "activo")); // Solo productos activos
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading-container"><p className="loading">Cargando...</p></div>;

  if (error) return <div className="error-container"><p className="error">{error}</p></div>;

  return (
    <div className="productos-container">
      <h2 className="titulo-productos">Productos Disponibles</h2>
      <div className="productos-list">
        {productos.map((producto) => (
          <div key={producto.id} className="producto-card">
            {/* Imagen del producto */}
            <img
              src={producto.imagen || `https://via.placeholder.com/300x200?text=${producto.modelo}`}
              alt={producto.modelo}
              className="producto-img"
            />
            <div className="producto-info">
              <h3 className="producto-nombre">{producto.marca} {producto.modelo}</h3>
              <p className="producto-precio">${producto.precio}</p>
              <ul className="producto-caracteristicas">
                <li><strong>Sistema Operativo:</strong> {producto.sistema_operativo}</li>
                <li><strong>Capacidad:</strong> {producto.capacidad_almacenamiento}GB</li>
              </ul>
            </div>
            <div className="producto-btn-container">
              <button className="producto-btn">Ver Más</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Productos;

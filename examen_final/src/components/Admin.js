import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Admin.css"; // Asegúrate de que el CSS esté correctamente importado

function Admin() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    marca: "",
    modelo: "",
    sistema_operativo: "",
    capacidad_almacenamiento: "",
    precio: "",
    estado: "",
  });
  const [editId, setEditId] = useState(null);

  // Cargar los datos de los smartphones al inicio
  useEffect(() => {
    fetchSmartphones();
  }, []);

  const fetchSmartphones = () => {
    axios
      .get("http://127.0.0.1:8000/api/smartphones")
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      // Si editamos un smartphone
      axios
        .put(`http://127.0.0.1:8000/api/smartphones/${editId}`, form)
        .then(() => {
          // Actualizamos el estado de los smartphones de manera inmediata
          setData((prevData) =>
            prevData.map((item) =>
              item.id === editId ? { ...item, ...form } : item
            )
          );
          // Limpiar el formulario después de la edición
          resetForm();
        })
        .catch((error) => setError(error.message));
    } else {
      // Si es una nueva entrada
      axios
        .post("http://127.0.0.1:8000/api/smartphones", form)
        .then((response) => {
          setData((prevData) => [...prevData, response.data]); // Añadimos el nuevo smartphone al estado
          resetForm(); // Limpiar el formulario
        })
        .catch((error) => setError(error.message));
    }
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://127.0.0.1:8000/api/smartphones/${id}`)
      .then(() => {
        // Eliminamos el smartphone del estado de manera inmediata
        setData((prevData) => prevData.filter((item) => item.id !== id));
      })
      .catch((error) => setError(error.message));
  };

  const handleEdit = (smartphone) => {
    // Llenamos el formulario con los datos del smartphone seleccionado para editar
    setForm(smartphone);
    setEditId(smartphone.id); // Establecemos el ID de edición
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const resetForm = () => {
    setForm({
      marca: "",
      modelo: "",
      sistema_operativo: "",
      capacidad_almacenamiento: "",
      precio: "",
      estado: "",
    });
    setEditId(null); // Restablecer el ID de edición
  };

  if (loading) return <p className="loading">Cargando...</p>;

  if (error) return <p className="error">{error}</p>;

  return (
    <div className="admin-container">
      <h1>Área de Administración</h1>

      {/* Formulario para agregar o editar smartphone */}
      <form onSubmit={handleSubmit} className="form">
        <h2>{editId ? "Editar Smartphone" : "Agregar Smartphone"}</h2>
        <input
          type="text"
          name="marca"
          placeholder="Marca"
          value={form.marca}
          onChange={handleChange}
          required
          className="input"
        />
        <input
          type="text"
          name="modelo"
          placeholder="Modelo"
          value={form.modelo}
          onChange={handleChange}
          required
          className="input"
        />
        <input
          type="text"
          name="sistema_operativo"
          placeholder="Sistema Operativo"
          value={form.sistema_operativo}
          onChange={handleChange}
          required
          className="input"
        />
        <input
          type="number"
          name="capacidad_almacenamiento"
          placeholder="Capacidad de Almacenamiento (GB)"
          value={form.capacidad_almacenamiento}
          onChange={handleChange}
          required
          className="input"
        />
        <input
          type="number"
          name="precio"
          placeholder="Precio"
          value={form.precio}
          onChange={handleChange}
          required
          className="input"
        />
        <input
          type="text"
          name="estado"
          placeholder="Estado"
          value={form.estado}
          onChange={handleChange}
          required
          className="input"
        />
        <button type="submit" className="btn-submit">
          {editId ? "Actualizar" : "Agregar"}
        </button>
      </form>

      {/* Lista de smartphones */}
      <div className="smartphone-list">
        {data.map((smartphone) => (
          <div key={smartphone.id} className="smartphone-item">
            <div className="smartphone-info">
              <h3>{smartphone.marca} {smartphone.modelo}</h3>
              <p><strong>Sistema Operativo:</strong> {smartphone.sistema_operativo}</p>
              <p><strong>Capacidad:</strong> {smartphone.capacidad_almacenamiento}GB</p>
              <p><strong>Precio:</strong> ${smartphone.precio}</p>
              <p><strong>Estado:</strong> {smartphone.estado}</p>
            </div>
            <div className="smartphone-actions">
              <button
                onClick={() => handleEdit(smartphone)}
                className="btn-edit"
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(smartphone.id)}
                className="btn-delete"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;

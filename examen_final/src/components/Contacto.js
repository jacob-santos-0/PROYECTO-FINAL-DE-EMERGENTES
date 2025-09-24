import React, { useState } from "react";
import "./Contactos.css";

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("¡Formulario enviado!");
    setFormData({
      nombre: "",
      email: "",
      mensaje: "",
    });
  };

  return (
    <div className="contact-container">
      <div className="contact-info">
        <h2>Contacto</h2>
        <p>Contactanos llenando el formuladorio, muchas gracias</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Tu nombre"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Correo Electrónico</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Tu correo electrónico"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="mensaje">Mensaje</label>
          <textarea
            id="mensaje"
            name="mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            placeholder="Tu mensaje"
            required
          ></textarea>
        </div>
        <button type="submit" className="submit-btn">Enviar</button>
      </form>
    </div>
  );
};

export default Contacto;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

// Ruta de la imagen que se encuentra en la carpeta 'public/img'
const headerImage = `${process.env.PUBLIC_URL}/img/Header.jpg`;

const Header = () => {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  // Estilo en línea para el header con ajustes para la imagen
  const headerStyle = {
    backgroundImage: `url(${headerImage}), linear-gradient(to right, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0.5))`, 
    backgroundSize: "cover",  // Asegura que la imagen cubra el espacio sin distorsionar
    backgroundPosition: "left center",  // Coloca la imagen en el lado izquierdo
    backgroundRepeat: "no-repeat", 
    height: "100vh", // Asegura que ocupe toda la altura de la ventana
    color: "white",  // Texto en blanco
    textAlign: "center", // Centra el texto
    display: "flex",   // Usa flexbox para centrar el contenido
    justifyContent: "center", // Centrado horizontal
    alignItems: "center", // Centrado vertical
    fontFamily: "'Poppins', sans-serif", // Fuente moderna
    position: "relative", // Asegura que el contenido no se superponga
    zIndex: 1, // Asegura que el header se coloque sobre otros elementos
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5)", // Sombra
  };

  return (
    <header className="header" style={headerStyle}>
      <div className="header-content">
        <h1>SMARTPHONES</h1>
        <nav className="navbar">
          <div className="nav-links-container">
            <ul className={`nav-links ${menuActive ? "active" : ""}`}>
              <li>
                <Link to="/" className="nav-link">Inicio</Link>
              </li>
              <li>
                <Link to="/productos" className="nav-link">Productos</Link>
              </li>
              <li>
                <Link to="/contacto" className="nav-link">Contacto</Link>
              </li>
            </ul>
          </div>
        </nav>
        <div className={`burger ${menuActive ? "active" : ""}`} onClick={toggleMenu}>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </header>
  );
};

export default Header;

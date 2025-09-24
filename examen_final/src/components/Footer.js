import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";  // Asegúrate de crear el archivo Footer.css para el estilo

const Footer = () => {
  // Ruta de la imagen de fondo del footer
  const footerImage = `${process.env.PUBLIC_URL}/img/FooterBackground.jpg`;

  // Estilo en línea para el footer con imagen de fondo
  const footerStyle = {
    backgroundImage: `url(${footerImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    textAlign: "center",
    padding: "80px 0", // Aumento el padding para darle más espacio
    fontFamily: "'Roboto', sans-serif",
    boxShadow: "0 -4px 6px rgba(0, 0, 0, 0.2)",
    position: "relative",
    zIndex: 1,
  };

  return (
    <footer className="footer" style={footerStyle}>
      <div className="footer-content">
        {/* Información adicional */}
        <div className="footer-info">
          <p>&copy; 2024 fue un año de muchos buenos recuerdos</p>
          <p>Dirección: Calle arce, Potosí, Bolivia</p>
        </div>

        {/* Redes sociales */}
        <div className="footer-social">
          <Link to="https://facebook.com" className="social-link">Facebook</Link>
          <Link to="https://twitter.com" className="social-link">Twitter</Link>
          <Link to="https://instagram.com" className="social-link">Instagram</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

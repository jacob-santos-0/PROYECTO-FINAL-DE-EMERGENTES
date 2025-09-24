// ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Aquí puedes definir la condición para la protección (ej., si el usuario está autenticado)
  const isAuthenticated = true; // Cambia esto según tu lógica de autenticación

  if (!isAuthenticated) {
    return <Navigate to="/" />; // Si no está autenticado, redirige a la página de inicio
  }

  return children; // Si está autenticado, renderiza el componente hijo
};

export default ProtectedRoute;

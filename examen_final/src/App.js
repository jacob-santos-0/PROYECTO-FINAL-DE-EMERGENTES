// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainContent from "./components/MainContent";
import Admin from "./components/Admin"; // Componente Admin
import Inicio from "./components/Inicio"; // Componente Inicio
import Productos from "./components/Productos"; // Componente Productos
import Contacto from "./components/Contacto"; // Componente Contacto
import ProtectedRoute from "./components/ProtectedRoute"; // Ruta protegida

function App() {
  return (
    <Router>
      <div>
        {/* Rutas públicas con Header y Footer */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <Inicio />
                <Footer />
              </>
            }
          />
          <Route
            path="/productos"
            element={
              <>
                <Header />
                <Productos />
                <Footer />
              </>
            }
          />
          <Route
            path="/contacto"
            element={
              <>
                <Header />
                <Contacto />
                <Footer />
              </>
            }
          />
          
          {/* Ruta del administrador (sin Header ni Footer) */}
          <Route
            path="/administrador"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

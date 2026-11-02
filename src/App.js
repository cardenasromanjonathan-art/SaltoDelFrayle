import React from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";

// Páginas públicas
import Inicio from "./Components/Inicio";
import Nosotros from "./Components/Nosotros";
import Servicios from "./Components/Servicios";
import Contacto from "./Components/Contacto";
import TrabajaConNosotros from "./Components/TrabajaConNosotros";
import PrivacyNotice from "./Components/PrivacyNotice";
import Navegacion from "./Components/Navegacion";
import Footer from "./Components/Footer";
import MenuDigital from "./Components/MenuDigital";
import WhatsAppFloatingButton from "./Components/WhatsAppFloatingButton";

// Panel administrativo
import { Acceso } from "./Components/index.jsx";
import AdminPanelSection from "./Components/AdminPanelSection";
import { isAdminAuthenticated } from "./lib/adminAuth";

function AdminRoute() {
  return isAdminAuthenticated() ? <AdminPanelSection /> : <Navigate to="/acceso" replace />;
}

export const App = () => {
  return (
    <div className="App">
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          {/* ── Rutas administrativas (sin navbar pública ni footer) ── */}
          <Route path="/acceso" element={<Acceso />} />
          <Route path="/admin/*" element={<AdminRoute />} />

          {/* ── Rutas públicas (con Navegacion y Footer) ── */}
          <Route
            path="*"
            element={
              <>
                <Navegacion />
                <Routes>
                  <Route path="/" element={<Inicio />} />
                  <Route path="/carta" element={<MenuDigital />} />
                  <Route path="/nosotros" element={<Nosotros />} />
                  <Route path="/servicios" element={<Servicios />} />
                  <Route path="/contacto" element={<Contacto />} />
                  <Route path="/trabaja-con-nosotros" element={<TrabajaConNosotros />} />
                  <Route path="/privacidad" element={<PrivacyNotice />} />
                </Routes>
                <Footer />
                <WhatsAppFloatingButton />
              </>
            }
          />
        </Routes>
      </Router>
    </div>
  );
};

export default App;

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Calendar } from "lucide-react";

export const Navegacion = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: "Inicio", path: "/" },
    { label: "Carta Digital", path: "/carta", isHighlighted: true },
    { label: "Nosotros", path: "/nosotros" },
    { label: "Servicios & Eventos", path: "/servicios" },
    { label: "Contacto", path: "/contacto" },
    { label: "Trabaja con nosotros", path: "/trabaja-con-nosotros" },
  ];

  return (
    <nav className="w-full bg-[#f6f3ed]/95 backdrop-blur-md border-b border-[#d6dcd4] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-[#143f43] text-white flex items-center justify-center font-serif font-bold text-base shadow-sm group-hover:scale-105 transition-transform">
            SF
          </div>
          <div>
            <span className="font-serif text-xl md:text-2xl font-medium text-[#213b3d] tracking-tight group-hover:text-[#143f43] transition-colors block leading-tight">
              El Salto del Fraile
            </span>
            <span className="text-[10px] text-[#687674] tracking-widest uppercase font-sans">
              La Herradura · Chorrillos
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs md:text-sm tracking-wide transition-all py-1 font-medium relative ${
                  isActive
                    ? "text-[#143f43] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#143f43]"
                    : link.isHighlighted
                    ? "text-[#143f43] font-semibold bg-[#e5edea] px-3 py-1.5 rounded-full hover:bg-[#143f43] hover:text-white"
                    : "text-[#687674] hover:text-[#143f43]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/acceso"
            className="text-xs font-semibold text-[#687674] transition-colors hover:text-[#143f43]"
          >
            Panel Admin
          </Link>
          <a
            href="/#reservas"
            className="inline-flex items-center gap-2 bg-[#143f43] text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-[#213b3d] transition-all shadow-sm"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reservar Mesa</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-[#143f43] p-2 focus:outline-none"
          aria-label="Abrir menú"
        >
          <svg
            width="24"
            height="24"
            style={{ width: "24px", height: "24px", display: "inline-block" }}
            className="w-6 h-6 fill-current"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M18.3 5.71a1 1 0 00-1.41-1.41L12 9.17 7.11 4.3a1 1 0 10-1.41 1.41L10.59 10.58l-4.89 4.89a1 1 0 101.41 1.41L12 12l4.89 4.89a1 1 0 001.41-1.41l-4.89-4.89 4.89-4.88z"
              />
            ) : (
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-[#f6f3ed] border-b border-[#d6dcd4] px-6 py-4 flex flex-col gap-3 shadow-xl">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`py-2 text-sm font-medium ${
                  isActive ? "text-[#143f43] font-bold" : "text-[#687674]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-[#d6dcd4] flex flex-col gap-2">
            <a
              href="/#reservas"
              onClick={() => setMenuOpen(false)}
              className="text-center bg-[#143f43] text-white text-xs font-semibold py-3 rounded-xl shadow"
            >
              Reservar Mesa Online
            </a>
            <Link
              to="/acceso"
              onClick={() => setMenuOpen(false)}
              className="py-2 text-center text-xs font-semibold text-[#143f43]"
            >
              Acceso Administrativo
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navegacion;

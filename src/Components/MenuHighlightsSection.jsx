// src/Components/MenuHighlightsSection.jsx
import React from "react";
import { Link } from "react-router-dom";
import { UtensilsCrossed, ArrowRight } from "lucide-react";
import { getMenuItems, useStorageVersion } from "../lib/storageService";

export const MenuHighlightsSection = () => {
  useStorageVersion(); // vuelve a dibujar cuando llegan los platos de la API
  const highlights = getMenuItems().slice(0, 3);

  return (
    <section
      id="carta"
      className="flex flex-col relative self-stretch w-full bg-[#143f43] text-white py-16 px-6 md:px-[72px]"
      aria-labelledby="menu-highlights-title"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 pb-12 border-b border-[#213b3d]">
        <div className="flex flex-col items-start gap-4 max-w-2xl">
          <p className="text-[#cfdbd7] font-semibold text-xs tracking-widest uppercase">
            02 / A LA MESA
          </p>
          <h2
            id="menu-highlights-title"
            className="text-[#f6f3ed] font-serif text-4xl md:text-5xl font-medium tracking-tight leading-tight"
          >
            Sabores de aquí.
            <br />
            Inspiración sin fronteras.
          </h2>
          <p className="text-[#d7e2dc] text-sm md:text-base leading-relaxed">
            Descubre nuestra cocina marina tradicional peruana e internacional frente al acantilado de La Herradura.
            Ingredientes frescos del día, recetas con historia y una vista privilegiada.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/carta"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#f6f3ed] text-[#143f43] hover:bg-white font-semibold text-xs transition-colors shadow-lg"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Ver Carta Digital Completa</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/#reservas"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/30 text-white hover:bg-white/10 font-semibold text-xs transition-colors"
          >
            <span>Reservar mesa</span>
          </Link>
        </div>
      </div>

      {/* Featured Preview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {highlights.map((dish) => (
          <div
            key={dish.id}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#e5b869] text-[#213b3d]">
                  {dish.tags?.[0] || "Carta"}
                </span>
                <span className="font-serif font-bold text-[#f6f3ed] text-lg">
                  S/ {dish.price.toFixed(2)}
                </span>
              </div>
              <h3 className="font-serif text-xl font-medium text-[#f6f3ed] mb-2">
                {dish.name}
              </h3>
              <p className="text-xs text-[#cfdbd7] leading-relaxed line-clamp-3">
                {dish.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-[#cfdbd7]">El Salto del Fraile</span>
              <Link
                to="/carta"
                className="text-xs font-semibold text-[#e5b869] hover:underline inline-flex items-center gap-1"
              >
                <span>Ver en carta</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuHighlightsSection;

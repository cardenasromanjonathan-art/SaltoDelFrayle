// src/Components/WelcomeHeroSection.jsx
import React from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  UtensilsCrossed,
  ArrowRight,
  Sparkles,
  MapPin,
  Star,
  Compass,
  Wine,
} from "lucide-react";

export const WelcomeHeroSection = () => {
  return (
    <section
      id="inicio"
      aria-label="Bienvenida a El Salto del Fraile"
      className="relative w-full min-h-[85vh] md:min-h-[90vh] flex flex-col justify-center overflow-hidden bg-[#0d2a2d] text-white"
    >
      {/* Fondo Inmersivo Panorámico con Imagen y Capas Cinemáticas */}
      <div className="absolute inset-0 z-0">
        <img
          src="/img/Inicio 1.svg"
          alt="Vista panorámica de El Salto del Fraile frente al Océano Pacífico en La Herradura"
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Degradado cinematográfico para máxima profundidad y legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d2a2d]/95 via-[#0d2a2d]/80 to-[#0d2a2d]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d2a2d] via-transparent to-black/30" />
      </div>

      {/* Contenido Principal */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 w-full">
        <div className="max-w-3xl">
          {/* Fila de Badges Superiores: Ubicación & Disponibilidad en Vivo */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#e5b869]" />
              <span className="text-xs uppercase tracking-widest font-semibold text-[#f6f3ed]">
                La Herradura · Chorrillos · Lima
              </span>
            </div>

            {/* Píldora de Estado en Vivo (Live Status) */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 backdrop-blur-md border border-emerald-500/40 text-xs text-emerald-200 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-medium">Mesas disponibles hoy · Almuerzo & Atardecer</span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs text-[#e5b869] font-medium">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>4.8 / 5</span>
            </div>
          </div>

          {/* Título Principal Editorial */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.05] text-[#f6f3ed] drop-shadow-md">
            El mar a tus pies.
            <br />
            <span className="italic font-normal text-[#e5b869] font-serif">
              Una leyenda viva
            </span>
            <br />
            en tu mesa.
          </h1>

          {/* Descripción Evocadora */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-[#d7e2dc] font-light leading-relaxed max-w-2xl">
            Alta cocina marina e internacional sobre los emblemáticos acantilados de
            La Herradura. Disfruta de la mejor vista al Océano Pacífico, coctelería
            de autor y la historia que acompaña cada velada.
          </p>

          {/* Llamadas a la Acción Limpias y Elegantes */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#reservas"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#e5b869] hover:bg-[#d4a758] text-[#143f43] font-semibold text-sm shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Reservar Mesa Frente al Mar</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              to="/carta"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm transition-all"
            >
              <UtensilsCrossed className="w-4 h-4 text-[#e5b869]" />
              <span>Ver Carta & Maridaje</span>
            </Link>
          </div>

          {/* Micro credenciales al pie del Hero */}
          <div className="mt-12 pt-8 border-t border-white/15 flex flex-wrap items-center gap-6 md:gap-8 text-xs text-[#cfdbd7]">
            <span className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#e5b869]" />
              Vista panorámica 180° al Pacífico
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#e5b869]" />
              Tradicional show del salto en vivo
            </span>
            <span className="flex items-center gap-2">
              <Wine className="w-4 h-4 text-[#e5b869]" />
              Pisco Sours catedral & cocina de autor
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeHeroSection;

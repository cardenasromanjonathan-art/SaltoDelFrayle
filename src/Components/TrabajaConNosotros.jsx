import React from "react";
import { CareersSection } from "./CareersSection";

export const TrabajaConNosotros = () => {
  return (
    <div className="w-full flex flex-col bg-[#f6f3ed]">
      {/* Hero Header for Trabaja con Nosotros */}
      <section className="py-16 px-6 md:px-12 text-center bg-[#ebe5d9] border-b border-[#d6dcd4]">
        <span className="text-[#143f43] text-xs font-semibold tracking-widest uppercase">
          Únete a nuestro equipo
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-[#213b3d] mt-3 mb-4">
          Trabaje con nosotros
        </h1>
        <p className="max-w-2xl mx-auto text-[#687674] text-base md:text-lg">
          Buscamos personas apasionadas por la cocina, la hospitalidad y el mar para formar parte de El Salto del Fraile.
        </p>
      </section>

      <CareersSection />
    </div>
  );
};

export default TrabajaConNosotros;

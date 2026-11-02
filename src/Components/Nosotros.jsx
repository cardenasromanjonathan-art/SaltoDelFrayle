import React from "react";
import { AboutUsSection } from "./AboutUsSection";
import { BrandLegendSection } from "./BrandLegendSection";
import { GallerySection } from "./GallerySection";

export const Nosotros = () => {
  return (
    <div className="w-full flex flex-col bg-[#f6f3ed]">
      {/* Hero Header for Nosotros */}
      <section className="py-16 px-6 md:px-12 text-center bg-[#ebe5d9] border-b border-[#d6dcd4]">
        <span className="text-[#143f43] text-xs font-semibold tracking-widest uppercase">
          Nuestra Esencia
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-[#213b3d] mt-3 mb-4">
          Nosotros
        </h1>
        <p className="max-w-2xl mx-auto text-[#687674] text-base md:text-lg">
          Tradición, mar y leyenda viva en las costas de La Herradura. Conoce nuestra historia culinaria y el místico salto de Francisco.
        </p>
      </section>

      <AboutUsSection />
      <BrandLegendSection />
      <GallerySection />
    </div>
  );
};

export default Nosotros;
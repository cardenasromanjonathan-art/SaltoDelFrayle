import React from "react";
import { VenueSpacesSection } from "./VenueSpacesSection";
import { EventsSection } from "./EventsSection";
import { VisitReservationSection } from "./VisitReservationSection";
import { MenuHighlightsSection } from "./MenuHighlightsSection";

export const Servicios = () => {
  return (
    <div className="w-full flex flex-col bg-[#f6f3ed]">
      {/* Hero Header for Servicios */}
      <section className="py-16 px-6 md:px-12 text-center bg-[#ebe5d9] border-b border-[#d6dcd4]">
        <span className="text-[#143f43] text-xs font-semibold tracking-widest uppercase">
          Experiencias Gastronómicas y Espacios
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-[#213b3d] mt-3 mb-4">
          Servicios y Eventos
        </h1>
        <p className="max-w-2xl mx-auto text-[#687674] text-base md:text-lg">
          Celebraciones privadas, cenas corporativas frente al mar, banquetes y reservas exclusivas en nuestros acogedores ambientes.
        </p>
      </section>

      <VenueSpacesSection />
      <EventsSection />
      <MenuHighlightsSection />
      <VisitReservationSection />
    </div>
  );
};

export default Servicios;

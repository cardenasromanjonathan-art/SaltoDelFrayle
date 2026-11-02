import React, { useState } from "react";

const eventCards = [
  {
    title: "Paquetes de salón",
    description: "Un espacio para reunir a quienes más importan.",
    icon: "🏛️",
  },
  {
    title: "Paquetes de eventos",
    description: "Conversemos sobre tu celebración y lo que necesitas.",
    icon: "🎉",
  },
];

export const EventsSection = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleConsultation = (eventTitle) => {
    setSelectedEvent(eventTitle);
    setIsSubmitted(false);
  };

  const closeModal = () => {
    setSelectedEvent(null);
    setIsSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section
      id="eventos"
      aria-labelledby="events-section-title"
      className="flex items-start gap-[72px] px-[72px] py-20 relative self-stretch w-full flex-[0_0_auto] max-md:flex-col max-md:px-6"
    >
      <div className="flex flex-col w-[410px] items-start gap-[22px] relative max-md:w-full">
        <div className="text-[#143f43] relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap">
          05 / OCASIONES ESPECIALES
        </div>
        <h2
          id="events-section-title"
          className="text-[#213b3d] relative self-stretch [font-family:'Cormorant_Garamond-Medium',Helvetica] font-medium text-[54px] tracking-[-0.54px] leading-[56.7px] max-md:text-[40px] max-md:leading-[44px]"
        >
          Celebra con el mar de fondo.
        </h2>
        <p className="self-stretch text-[#687674] text-base leading-[26.4px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0]">
          Conoce nuestros paquetes de salón y eventos. Consulta con el equipo
          las opciones y condiciones vigentes.
        </p>
      </div>
      <div className="flex items-start gap-5 relative flex-1 grow max-md:w-full max-md:flex-col">
        {eventCards.map((card) => (
          <article
            key={card.title}
            className="flex flex-col items-start gap-[22px] p-7 relative flex-1 grow bg-[#fffdfa] border border-solid border-[#d6dcd4]"
          >
            <div className="relative w-7 h-7 text-[28px]" aria-hidden="true">
              {card.icon}
            </div>
            <h3 className="relative self-stretch [font-family:'Cormorant_Garamond-Regular',Helvetica] font-normal text-[#213b3d] text-3xl tracking-[0] leading-[normal]">
              {card.title}
            </h3>
            <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-[13px] tracking-[0] leading-[21.4px]">
              {card.description}
            </p>
            <button
              type="button"
              onClick={() => handleConsultation(card.title)}
              className="border-[#143f43] bg-transparent appearance-none inline-flex h-[52px] items-center justify-center gap-[18px] px-[22px] py-0 relative rounded overflow-hidden border border-solid cursor-pointer hover:bg-[#143f43] hover:text-white transition-colors"
              aria-label={`Consultar opciones de ${card.title.toLowerCase()}`}
            >
              <span className="relative w-fit [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#143f43] text-[13px] tracking-[0] leading-[normal]">
                Consultar opciones →
              </span>
            </button>
          </article>
        ))}
      </div>

      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#143f43]/60 px-6 p-4"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            className="relative w-full max-w-[520px] rounded-lg bg-[#f6f3ed] p-8 shadow-2xl border border-[#d6dcd4]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="events-modal-title"
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-5 top-4 text-[#143f43] text-2xl leading-none cursor-pointer hover:opacity-70"
              aria-label="Cerrar ventana"
            >
              ×
            </button>

            {isSubmitted ? (
              <div className="flex flex-col gap-4 text-center py-4">
                <span className="text-4xl">✨</span>
                <h3 className="font-serif text-[#213b3d] text-3xl">
                  Solicitud enviada
                </h3>
                <p className="text-[#687674] text-sm leading-relaxed">
                  Gracias por tu interés en <strong>{selectedEvent}</strong>. Nuestro equipo de eventos se comunicará contigo a la brevedad.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-4 bg-[#143f43] text-white h-12 px-6 rounded font-semibold text-sm self-center cursor-pointer hover:bg-[#1d5559] transition-colors"
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <span className="text-[#143f43] text-xs font-semibold tracking-wider uppercase">
                    Consulta personalizada
                  </span>
                  <h3
                    id="events-modal-title"
                    className="font-serif text-[#213b3d] text-3xl mt-1"
                  >
                    {selectedEvent}
                  </h3>
                  <p className="text-[#687674] text-xs mt-1">
                    Déjanos tus datos para coordinar los detalles de tu evento.
                  </p>
                </div>

                <label className="flex flex-col gap-1 text-xs font-semibold text-[#143f43]">
                  Nombre y Apellidos
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre completo"
                    className="h-10 rounded border border-[#c8cfca] bg-white px-3 text-sm font-normal text-[#213b3d] outline-none focus:border-[#143f43]"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1 text-xs font-semibold text-[#143f43]">
                    Correo electrónico
                    <input
                      type="email"
                      required
                      placeholder="correo@ejemplo.com"
                      className="h-10 rounded border border-[#c8cfca] bg-white px-3 text-sm font-normal text-[#213b3d] outline-none focus:border-[#143f43]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold text-[#143f43]">
                    Teléfono
                    <input
                      type="tel"
                      required
                      placeholder="+51 999 999 999"
                      className="h-10 rounded border border-[#c8cfca] bg-white px-3 text-sm font-normal text-[#213b3d] outline-none focus:border-[#143f43]"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1 text-xs font-semibold text-[#143f43]">
                  Detalles del evento (Fecha estimada, número de invitados)
                  <textarea
                    rows="3"
                    required
                    placeholder="Cuéntanos brevemente sobre la celebración..."
                    className="rounded border border-[#c8cfca] bg-white p-2.5 text-sm font-normal text-[#213b3d] outline-none focus:border-[#143f43] resize-none"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-2 bg-[#143f43] text-white h-11 rounded font-semibold text-sm cursor-pointer hover:bg-[#1d5559] transition-colors"
                >
                  Enviar consulta
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default EventsSection;

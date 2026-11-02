// src/Components/QuickInfoSection.jsx
import React from "react";
import { Clock, MapPin, ShieldCheck, Sparkles } from "lucide-react";

const quickInfoItems = [
  {
    title: "Atención Todos los Días",
    description: "De 12:00 m. a 11:00 p.m. Almuerzos y cenas frente al mar",
    icon: Clock,
  },
  {
    title: "Ubicación Panorámica",
    description: "Playa La Herradura, sobre el acantilado del Morro Solar",
    icon: MapPin,
  },
  {
    title: "Mesas Garantizadas en Línea",
    description: "Reserva desde 1 a 20+ personas con mesa asignada en tiempo real",
    icon: ShieldCheck,
  },
  {
    title: "Show del Fraile en Vivo",
    description: "La tradicional representación del salto los fines de semana",
    icon: Sparkles,
  },
];

export const QuickInfoSection = () => {
  return (
    <section
      aria-label="Información rápida del restaurante"
      className="bg-[#ebe5d9] border-y border-[#d6dcd4] py-8 px-6 md:px-12 w-full"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickInfoItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-3.5 p-3 rounded-xl bg-white/50 border border-white/60 shadow-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-[#143f43] text-[#e5b869] flex items-center justify-center shrink-0 shadow-xs">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-serif font-semibold text-sm text-[#213b3d]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#687674] mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default QuickInfoSection;

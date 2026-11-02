import React from "react";

export const AboutUsSection = () => {
  return (
    <section
      id="nosotros"
      aria-labelledby="about-us-title"
      className="flex items-center gap-24 px-[72px] py-[88px] relative self-stretch w-full flex-[0_0_auto]"
    >
      <figure className="flex flex-col items-start gap-3 relative flex-1 grow">
        <img
          src="/img/Nuestro-restaurante-inicio.svg"
          alt="El Salto del Fraile · Bistro — Bar — Lounge"
          className="h-[420px] relative self-stretch w-full object-cover"
        />
        <figcaption className="relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-[11px] tracking-[0.11px] leading-[normal] whitespace-nowrap">
          EL SALTO DEL FRAILE · BISTRO — BAR — LOUNGE
        </figcaption>
      </figure>
      <div className="flex flex-col items-start gap-6 relative flex-1 grow">
        <div className="text-[#143f43] relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap">
          01 / NUESTRO RESTAURANTE
        </div>
        <h2
          id="about-us-title"
          className="text-[#213b3d] relative self-stretch [font-family:'Cormorant_Garamond-Medium',Helvetica] font-medium text-[54px] tracking-[-0.54px] leading-[56.7px]"
        >
          Aquí, el tiempo tiene otro ritmo.
        </h2>
        <p className="self-stretch text-[#687674] text-base leading-[26.4px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0]">
          A orillas del Pacífico, El Salto del Fraile reúne el encanto de La
          Herradura con una cocina que mira a nuestras raíces y al mundo.
        </p>
        <p className="self-stretch text-[#687674] text-base leading-[26.4px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0]">
          Ingredientes frescos, sabores tradicionales y técnicas innovadoras
          para compartir una buena mesa, sin prisa.
        </p>
        <a
          href="/nosotros"
          className="border-[#143f43] inline-flex h-[52px] items-center justify-center gap-[18px] px-[22px] py-0 relative rounded overflow-hidden border border-solid hover:bg-[#143f43] hover:text-white transition-colors"
        >
          <span className="relative w-fit [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#143f43] text-[13px] tracking-[0] leading-[normal] hover:text-white">
            Conoce nuestra historia →
          </span>
        </a>
      </div>
    </section>
  );
};

export default AboutUsSection;

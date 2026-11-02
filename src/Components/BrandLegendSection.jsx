import React from "react";

const paragraphs = [
  "Clarita y Francisco se enamoraron. El padre de ella los separó: envió a Francisco a un convento y a Clarita de viaje. Al despedirse del barco de su amada, el fraile se lanzó al mar; ella también lo hizo.",
  "Hoy, los pescadores representan el salto desde el peñasco y mantienen viva esta historia de La Herradura.",
];

export const BrandLegendSection = () => {
  return (
    <section
      id="leyenda"
      aria-labelledby="brand-legend-title"
      className="flex items-start relative self-stretch w-full flex-[0_0_auto] bg-[#ebe5d9]"
    >
      <img
        src="/img/Representación del salto.svg"
        alt="Representación del Salto del Fraile"
        className="relative w-[720px] h-[610px] object-cover flex-shrink-0"
      />
      <div className="flex flex-col items-start gap-6 p-[72px] relative flex-1 grow">
        <p className="text-[#143f43] relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap">
          06 / SEA PARTE DE LA LEYENDA
        </p>
        <h2
          id="brand-legend-title"
          className="text-[#213b3d] relative self-stretch [font-family:'Cormorant_Garamond-Medium',Helvetica] font-medium text-[54px] tracking-[-0.54px] leading-[56.7px]"
        >
          Hay historias que el mar no olvida.
        </h2>
        {paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="self-stretch text-[#687674] text-base leading-[26.4px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0]"
          >
            {paragraph}
          </p>
        ))}

        <p className="relative w-fit [font-family:'Cormorant_Garamond-Italic',Helvetica] font-normal italic text-[#143f43] text-[25px] tracking-[0] leading-[normal] whitespace-nowrap">
          Una leyenda. Un lugar. Un encuentro.
        </p>
      </div>
    </section>
  );
};

export default BrandLegendSection;

import React from "react";

const venueSpaces = [
  {
    imageSrc: "/img/Ambiente1.svg",
    imageAlt: "Vista al mar desde el restaurante",
    title: "Junto al Pacífico",
    description: "Nuestra vista al mar acompaña cada encuentro.",
  },
  {
    imageSrc: "/img/Ambiente2.svg",
    imageAlt: "Mesa preparada para compartir",
    title: "Momentos para compartir",
    description: "Una mesa preparada para disfrutar en buena compañía.",
  },
];

export const VenueSpacesSection = () => {
  return (
    <section
      id="experiencias"
      aria-labelledby="venue-spaces-title"
      className="flex flex-col items-start gap-9 px-[72px] py-20 relative self-stretch w-full flex-[0_0_auto]"
    >
      <header className="flex items-end gap-[120px] relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col items-start gap-4 relative flex-1 grow">
          <p className="text-[#143f43] relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap">
            03 / QUÉDATE UN POCO MÁS
          </p>
          <h2
            id="venue-spaces-title"
            className="text-[#213b3d] relative self-stretch [font-family:'Cormorant_Garamond-Medium',Helvetica] font-medium text-[54px] tracking-[-0.54px] leading-[56.7px]"
          >
            Un lugar para cada encuentro.
          </h2>
        </div>
        <p className="flex-1 text-[#687674] text-base leading-[26.4px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0]">
          Una comida en familia, una conversación entre amigos o una ocasión
          especial. Encuentra tu manera de disfrutar el mar.
        </p>
      </header>
      <div className="flex items-start gap-8 relative self-stretch w-full flex-[0_0_auto]">
        {venueSpaces.map((venueSpace) => (
          <article
            key={venueSpace.title}
            className="flex flex-col items-start gap-3.5 relative flex-1 grow"
          >
            <img
              src={venueSpace.imageSrc}
              alt={venueSpace.imageAlt}
              className="relative self-stretch w-full h-[340px] object-cover"
            />
            <h3 className="relative w-fit [font-family:'Cormorant_Garamond-Regular',Helvetica] font-normal text-[#213b3d] text-[34px] tracking-[0] leading-[normal]">
              {venueSpace.title}
            </h3>
            <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-[13px] tracking-[0] leading-[21.4px]">
              {venueSpace.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default VenueSpacesSection;

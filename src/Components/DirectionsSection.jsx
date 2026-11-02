import React from "react";

const openingHours = [
  {
    days: "Domingo a jueves",
    hours: "11:00 am–12:00 am",
  },
  {
    days: "Viernes y sábado",
    hours: "11:00 am–01:00 am",
  },
];

const contactPhoneNumbers = ["(+51) 913 060 779", "(+51) 984 762 845"];

export const DirectionsSection = () => {
  return (
    <section
      id="como-llegar"
      aria-labelledby="directions-title"
      className="flex items-start gap-20 px-[72px] py-20 relative self-stretch w-full flex-[0_0_auto] bg-[#e5edea]"
    >
      <span id="horarios-y-ubicacion" className="sr-only" />
      <div className="flex flex-col items-start gap-6 relative flex-1 grow">
        <p className="text-[#143f43] relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap">
          08 / NOS VEMOS FRENTE AL MAR
        </p>
        <h2
          id="directions-title"
          className="text-[#213b3d] relative self-stretch [font-family:'Cormorant_Garamond-Medium',Helvetica] font-medium text-[54px] tracking-[-0.54px] leading-[56.7px]"
        >
          Ven a La Herradura.
        </h2>
        <address className="not-italic self-stretch text-[#687674] text-base leading-[26.4px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0]">
          Nº 1 Salida a Chorrillos – Playa La Herradura, Morro Solar – Lima –
          Perú.
        </address>
        <div
          aria-hidden="true"
          className="relative self-stretch w-full h-px bg-[#d6dcd4]"
        />
        <h3 className="relative w-fit [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#213b3d] text-sm tracking-[0] leading-[normal]">
          Abierto todos los días
        </h3>
        <dl className="flex-col gap-3 flex items-start relative self-stretch w-full flex-[0_0_auto]">
          {openingHours.map((schedule) => (
            <div
              key={schedule.days}
              className="flex items-start justify-between relative self-stretch w-full flex-[0_0_auto]"
            >
              <dt className="relative w-fit mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-sm tracking-[0] leading-[normal]">
                {schedule.days}
              </dt>
              <dd className="relative w-fit mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#213b3d] text-sm tracking-[0] leading-[normal]">
                {schedule.hours}
              </dd>
            </div>
          ))}
        </dl>
        <div
          aria-hidden="true"
          className="relative self-stretch w-full h-px bg-[#d6dcd4]"
        />
        <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#143f43] text-sm tracking-[0] leading-[25.2px]">
          {contactPhoneNumbers.map((phoneNumber, index) => (
            <span key={phoneNumber}>
              <a
                href={`tel:${phoneNumber.replace(/[^\d+]/g, "")}`}
                className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143f43] focus-visible:ring-offset-2"
              >
                {phoneNumber}
              </a>
              {index < contactPhoneNumbers.length - 1 && <br />}
            </span>
          ))}
        </p>
        <a
          href="mailto:info@elsaltodelfraile.com"
          className="relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-[#143f43] text-[13px] tracking-[0] leading-[normal] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143f43] focus-visible:ring-offset-2"
        >
          info@elsaltodelfraile.com
        </a>
        <a
          href="https://www.google.com/maps/search/?api=1&query=El+Salto+del+Fraile%2C+Playa+La+Herradura%2C+Chorrillos%2C+Lima%2C+Per%C3%BA"
          target="_blank"
          rel="noreferrer"
          className="bg-[#143f43] border-transparent inline-flex h-[52px] items-center justify-center gap-[18px] px-[22px] py-0 relative rounded overflow-hidden border border-solid transition-colors hover:bg-[#1d5559] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143f43] focus-visible:ring-offset-2"
          aria-label="Abrir indicaciones de El Salto del Fraile en Google Maps"
        >
          <span className="relative w-fit [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-[13px] tracking-[0] leading-[normal]">
            Abrir indicaciones →
          </span>
        </a>
      </div>
      <div className="flex flex-col items-start relative flex-1 grow">
        <img
          src="/img/08.svg"
          alt="Vista de Playa La Herradura y el restaurante El Salto del Fraile"
          className="h-[400px] relative self-stretch w-full object-cover"
        />
        <div className="flex flex-col items-start gap-3 p-7 relative self-stretch w-full flex-[0_0_auto] bg-[#fffdfa]">
          <h3 className="relative w-fit mt-[-1.00px] [font-family:'Cormorant_Garamond-Regular',Helvetica] font-normal text-[#213b3d] text-3xl tracking-[0] leading-[normal] whitespace-nowrap">
            El Salto del Fraile
          </h3>
          <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-[13px] tracking-[0] leading-[21.4px]">
            Playa La Herradura · Chorrillos. Encuentra la ruta hacia el
            restaurante antes de salir.
          </p>
          <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#143f43] text-xs tracking-[0] leading-[19.2px]">
            Hasta 10 personas: visita directa sin reserva.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DirectionsSection;

import React from "react";

const exploreLinks = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Carta", href: "/#carta" },
  { label: "Reservas", href: "/#reservas" },
  { label: "Galería y leyenda", href: "/#galeria" },
  { label: "Contacto", href: "/contacto" },
  { label: "Trabaje con nosotros", href: "/trabaja-con-nosotros" },
];

const contactDetails = [
  { label: "(+51) 913 060 779", href: "tel:+51913060779" },
  { label: "(+51) 984 762 845", href: "tel:+51984762845" },
  {
    label: "reserva@elsaltodelfraile.com",
    href: "mailto:reserva@elsaltodelfraile.com",
  },
  {
    label: "booking@elsaltodelfraile.com",
    href: "mailto:booking@elsaltodelfraile.com",
  },
  {
    label: "info@elsaltodelfraile.com",
    href: "mailto:info@elsaltodelfraile.com",
  },
];

export const FooterSection = () => {
  return (
    <footer className="flex flex-col items-start gap-9 px-[72px] py-12 relative self-stretch w-full flex-[0_0_auto] bg-[#143f43]">
      <div className="flex items-start gap-10 relative self-stretch w-full flex-[0_0_auto] flex-wrap md:flex-nowrap">
        <div className="flex flex-col items-start gap-[18px] relative flex-1 grow">
          <a
            className="relative flex items-center"
            href="/#inicio"
            aria-label="El Salto del Fraile, volver al inicio"
          >
            <span className="text-[28px] font-medium text-[#f6f3ed] [font-family:'Cormorant_Garamond-Medium',serif]">
              El Salto del Fraile
            </span>
          </a>
          <p className="relative w-fit [font-family:'Cormorant_Garamond-Italic',Helvetica] font-normal italic text-[#f6f3ed] text-[26px] tracking-[0] leading-[normal] whitespace-nowrap">
            Sea parte de la Leyenda
          </p>
          <address className="self-stretch text-[#d7e2dc] text-[13px] leading-[21.4px] relative [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0] not-italic">
            Bistro · Bar · Lounge
            <br />
            La Herradura, Lima – Perú
          </address>
        </div>
        <nav
          className="flex flex-col w-[220px] items-start gap-3.5 relative"
          aria-label="Explora El Salto"
        >
          <div className="relative w-fit mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#afc3bd] text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap font-semibold">
            EXPLORA EL SALTO
          </div>
          {exploreLinks.map((link) => (
            <a
              key={link.label}
              className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#f6f3ed] text-[13px] tracking-[0] leading-[normal] no-underline hover:text-white transition-opacity"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <address
          className="flex flex-col w-[220px] items-start gap-3.5 relative not-italic"
          aria-label="Información de contacto"
        >
          <div className="relative w-fit mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#afc3bd] text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap font-semibold">
            CONVERSEMOS
          </div>
          {contactDetails.map((contact) => (
            <a
              key={contact.label}
              className="relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-[#f6f3ed] text-[13px] tracking-[0] leading-[normal] no-underline hover:text-white transition-opacity"
              href={contact.href}
            >
              {contact.label}
            </a>
          ))}
        </address>
        <nav
          className="flex flex-col w-[220px] items-start gap-3.5 relative"
          aria-label="Redes sociales"
        >
          <div className="relative w-fit mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#afc3bd] text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap font-semibold">
            SEGUINOS
          </div>
          <a
            className="relative w-fit [font-family:'Inter-Regular',Helvetica] font-normal text-[#f6f3ed] text-[13px] tracking-[0] leading-[normal] no-underline hover:text-white"
            href="/#redes-sociales"
          >
            Facebook · Instagram · YouTube
          </a>
        </nav>
      </div>
      <div
        className="relative self-stretch w-full h-px bg-[#406266]"
        role="separator"
        aria-hidden="true"
      />
      <div className="justify-between flex items-start relative self-stretch w-full flex-[0_0_auto]">
        <p className="relative w-fit mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#afc3bd] text-[11px] tracking-[0] leading-[normal] whitespace-nowrap">
          © 2026 El Salto del Fraile
        </p>
        <a
          className="relative w-fit mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#afc3bd] text-[11px] tracking-[0] leading-[normal] whitespace-nowrap no-underline hover:text-white"
          href="/privacidad"
        >
          Política de privacidad
        </a>
      </div>
    </footer>
  );
};

export default FooterSection;

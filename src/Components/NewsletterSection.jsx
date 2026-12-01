import React, { useState } from "react";
import { saveSubscriber } from "../lib/storageService";

const testimonials = [
  {
    name: "Luis Galvez",
    title: "Atención de Primera",
    message:
      "Atención y comida de primera. Definitivamente regresaré con mi familia.",
  },
  {
    name: "Anita Robles",
    title: "Excelente Comida",
    message:
      "Platos de mar preparados en su punto. Recomiendo el arroz con mariscos. Quedé encantada.",
  },
  {
    name: "Marcela Ochoa",
    title: "Calidad y atención superiores",
    message: "Gracias. Hicieron que mi aniversario de bodas sea inolvidable.",
  },
  {
    name: "Marcial Oquendo",
    title: "Atención de Primera",
    message:
      "Celebré mi cumpleaños con amigos y familia. Fue una noche increíble. Me sentí como en casa.",
  },
];

export const NewsletterSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const saved = await saveSubscriber({
      name: formData.name,
      email: formData.email,
    });
    if (saved) setIsSubscribed(true);
  };

  return (
    <section
      aria-labelledby="newsletter-title"
      className="flex flex-col items-start gap-12 px-6 md:px-[72px] py-20 relative self-stretch w-full flex-[0_0_auto] bg-[#ebe5d9]"
    >
      <header className="flex flex-col items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
        <p className="relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#143f43] text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap">
          09 / CONÉCTATE CON EL SALTO
        </p>
        <h2
          id="newsletter-title"
          className="relative self-stretch [font-family:'Cormorant_Garamond-Medium',Helvetica] font-medium text-[#213b3d] text-4xl md:text-[54px] tracking-[-0.54px] leading-tight"
        >
          Reciba novedades y promociones.
        </h2>
        <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-base tracking-[0] leading-[26.4px]">
          Suscríbase para recibir actualizaciones, promociones y novedades del
          restaurante.
        </p>
      </header>
      <div className="flex items-start gap-16 relative self-stretch w-full flex-[0_0_auto] max-md:flex-col">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col w-[420px] items-start gap-5 relative max-md:w-full"
        >
          {isSubscribed ? (
            <div className="flex flex-col gap-3 p-6 bg-[#fffdfa] rounded-2xl border border-[#d6dcd4] text-center w-full">
              <span className="text-3xl">📬</span>
              <h3 className="font-serif text-[#213b3d] text-2xl font-medium">
                ¡Gracias por suscribirte!
              </h3>
              <p className="text-[#687674] text-xs leading-relaxed">
                Te enviaremos nuestras novedades y promociones exclusivas.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
                <label
                  htmlFor="newsletter-name"
                  className="mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#143f43] text-[11px] tracking-[0.11px] whitespace-nowrap relative w-fit leading-[normal]"
                >
                  Nombre
                </label>
                <input
                  id="newsletter-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Su nombre"
                  autoComplete="name"
                  required
                  className="flex h-[52px] items-center px-4 py-0 relative self-stretch w-full bg-white rounded-xl overflow-hidden border border-solid border-[#d6dcd4] [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-[13px] tracking-[0] leading-[normal] placeholder:text-[#687674] focus:outline-none focus:border-[#143f43]"
                />
              </div>
              <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
                <label
                  htmlFor="newsletter-email"
                  className="relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#143f43] text-[11px] tracking-[0.11px] leading-[normal] whitespace-nowrap"
                >
                  Correo electrónico
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nombre@correo.com"
                  autoComplete="email"
                  required
                  className="flex h-[52px] items-center px-4 py-0 relative self-stretch w-full bg-white rounded-xl overflow-hidden border border-solid border-[#d6dcd4] [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-[13px] tracking-[0] leading-[normal] placeholder:text-[#687674] focus:outline-none focus:border-[#143f43]"
                />
              </div>
              <button
                type="submit"
                className="bg-[#143f43] border-transparent inline-flex h-[52px] items-center justify-center gap-[18px] px-[22px] py-0 relative rounded-xl overflow-hidden border border-solid cursor-pointer hover:bg-[#1d5559] transition-colors"
              >
                <span className="relative w-fit [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-[13px] tracking-[0] leading-[normal]">
                  Suscribirse al Boletín
                </span>
              </button>
              <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-[11px] tracking-[0] leading-[17.6px]">
                Al suscribirse acepta recibir comunicaciones promocionales y
                novedades de El Salto del Fraile.
              </p>
            </>
          )}
        </form>
        <section
          aria-labelledby="testimonials-title"
          className="flex flex-col items-start gap-5 relative flex-1 grow max-md:w-full"
        >
          <h3
            id="testimonials-title"
            className="relative self-stretch mt-[-1.00px] [font-family:'Cormorant_Garamond-Regular',Helvetica] font-normal text-[#213b3d] text-[34px] tracking-[0] leading-[normal]"
          >
            Testimonios de comensales
          </h3>
          <div className="gap-4 flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="flex flex-col items-start gap-3.5 p-6 relative self-stretch w-full flex-[0_0_auto] bg-[#fffdfa] rounded-xl overflow-hidden border border-solid border-[#d6dcd4]"
              >
                <div className="relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#143f43] text-[11px] tracking-[0.11px] leading-[normal] whitespace-nowrap">
                  {testimonial.name}
                </div>
                <div className="relative w-fit [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#213b3d] text-[13px] tracking-[0] leading-[normal]">
                  {testimonial.title}
                </div>
                <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-sm tracking-[0] leading-[23.1px]">
                  {testimonial.message}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default NewsletterSection;

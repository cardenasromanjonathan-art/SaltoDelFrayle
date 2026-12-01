import React, { useState } from "react";
import { saveJobApplication } from "../lib/storageService";

const careerAreas = [
  "Áreas: cocina, barra y atención al cliente.",
  "Consulta las oportunidades laborales.",
  "Completa el formulario de registro.",
];

export const CareersSection = () => {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "Cocina / Barra",
    profile: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const saved = await saveJobApplication({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      position: formData.position,
      message: formData.profile,
    });
    if (saved) setIsSubmitted(true);
  };

  const closeRegistration = () => {
    setIsRegistrationOpen(false);
    setIsSubmitted(false);
    setFormData({ name: "", email: "", phone: "", position: "Cocina / Barra", profile: "" });
  };

  return (
    <section
      id="trabaje-con-nosotros"
      className="flex flex-col items-start gap-8 px-6 md:px-[72px] py-20 relative self-stretch w-full flex-[0_0_auto] bg-[#f6f3ed]"
      aria-labelledby="careers-heading"
    >
      <span id="trabaja-con-nosotros" className="sr-only" />
      <div className="flex-col items-start gap-4 flex relative self-stretch w-full flex-[0_0_auto]">
        <p className="relative w-fit mt-[-1.00px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#143f43] text-[11px] tracking-[0.22px] leading-[normal] whitespace-nowrap">
          10 / TRABAJE CON NOSOTROS
        </p>
        <h2
          id="careers-heading"
          className="relative self-stretch [font-family:'Cormorant_Garamond-Medium',Helvetica] font-medium text-[#213b3d] text-4xl md:text-[54px] tracking-[-0.54px] leading-tight"
        >
          Forme parte del equipo.
        </h2>
        <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-base tracking-[0] leading-[26.4px]">
          Si te gusta la hospitalidad, la cocina y el mar, te invitamos a
          registrarte para oportunidades laborales en El Salto del Fraile.
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-start gap-12 md:gap-16 relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex flex-col md:w-[420px] items-start gap-5 relative">
          <p className="relative self-stretch mt-[-1.00px] [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-base tracking-[0] leading-[26.4px]">
            Los invitamos a formar parte de nuestro equipo.
          </p>
          <button
            type="button"
            onClick={() => setIsRegistrationOpen(true)}
            className="bg-[#143f43] border-transparent inline-flex h-[52px] items-center justify-center gap-[18px] px-[22px] py-0 relative rounded-xl overflow-hidden border border-solid cursor-pointer hover:bg-[#1d5559] transition-colors"
            aria-haspopup="dialog"
            aria-expanded={isRegistrationOpen}
          >
            <span className="[font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-[13px] tracking-[0] leading-[normal]">
              Regístrese Aquí →
            </span>
          </button>
          <p className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-[11px] tracking-[0] leading-[17.6px]">
            Envíe su información y perfil para ser considerado en futuras
            oportunidades.
          </p>
        </div>
        <div className="flex flex-col items-start gap-5 relative flex-1 grow">
          <h3 className="relative self-stretch mt-[-1.00px] [font-family:'Cormorant_Garamond-Regular',Helvetica] font-normal text-[#213b3d] text-[34px] tracking-[0] leading-[normal]">
            Nuestras Oportunidades
          </h3>
          <ul className="gap-3.5 flex flex-col items-start relative self-stretch w-full flex-[0_0_auto] list-none p-0 m-0">
            {careerAreas.map((area) => (
              <li
                key={area}
                className="relative self-stretch [font-family:'Inter-Regular',Helvetica] font-normal text-[#687674] text-sm tracking-[0] leading-[23.1px]"
              >
                • {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {isRegistrationOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-6"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeRegistration();
            }
          }}
        >
          <div
            className="relative w-full max-w-[520px] rounded-2xl bg-white p-8 shadow-2xl border border-[#d6dcd4]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-heading"
          >
            <button
              type="button"
              onClick={closeRegistration}
              className="absolute right-5 top-4 text-[#143f43] text-2xl leading-none cursor-pointer"
              aria-label="Cerrar formulario"
            >
              ×
            </button>
            {isSubmitted ? (
              <div className="flex flex-col gap-4 text-center py-4">
                <span className="text-4xl mx-auto">🎉</span>
                <h2
                  id="registration-heading"
                  className="font-serif text-[#213b3d] text-2xl font-bold"
                >
                  ¡Gracias por postular!
                </h2>
                <p className="text-[#687674] text-sm leading-relaxed">
                  Hemos registrado tus datos en nuestro sistema de selección. Si tu perfil calza con nuestras vacantes, te contactaremos prontamente.
                </p>
                <button
                  type="button"
                  onClick={closeRegistration}
                  className="mt-4 bg-[#143f43] h-11 rounded-xl px-6 text-white text-xs font-semibold cursor-pointer mx-auto"
                >
                  Entendido, cerrar
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1 border-b border-[#d6dcd4] pb-3">
                  <h2
                    id="registration-heading"
                    className="font-serif text-[#213b3d] text-2xl font-semibold"
                  >
                    Bolsa de Trabajo El Salto del Fraile
                  </h2>
                  <p className="text-[#687674] text-xs">
                    Comparte tus datos para integrarte a nuestra familia culinaria.
                  </p>
                </div>
                <label className="flex flex-col gap-1 text-[#143f43] text-xs font-semibold">
                  Nombre completo *
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-10 rounded-xl border border-[#c8cfca] bg-[#f6f3ed]/50 px-3 text-xs text-[#213b3d] outline-none focus:border-[#143f43]"
                  />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1 text-[#143f43] text-xs font-semibold">
                    Correo electrónico *
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-10 rounded-xl border border-[#c8cfca] bg-[#f6f3ed]/50 px-3 text-xs text-[#213b3d] outline-none focus:border-[#143f43]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[#143f43] text-xs font-semibold">
                    Teléfono / WhatsApp *
                    <input
                      type="tel"
                      required
                      placeholder="+51 9..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="h-10 rounded-xl border border-[#c8cfca] bg-[#f6f3ed]/50 px-3 text-xs text-[#213b3d] outline-none focus:border-[#143f43]"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1 text-[#143f43] text-xs font-semibold">
                  Área de interés
                  <select
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="h-10 rounded-xl border border-[#c8cfca] bg-[#f6f3ed]/50 px-3 text-xs text-[#213b3d] outline-none focus:border-[#143f43]"
                  >
                    <option value="Cocina y Ayudantía">Cocina (Cocineros, Ayudantes, Sushi/Ceviche)</option>
                    <option value="Bar y Coctelería">Bar & Bartender (Pisco y Coctelería)</option>
                    <option value="Atención y Salón">Salón (Mozos, Azafatas, Runners)</option>
                    <option value="Administración / Caja">Administración, Caja y Hostess</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1 text-[#143f43] text-xs font-semibold">
                  Perfil, experiencia previa y disponibilidad *
                  <textarea
                    required
                    rows="3"
                    value={formData.profile}
                    onChange={(e) => setFormData({ ...formData, profile: e.target.value })}
                    placeholder="Cuéntanos brevemente sobre tu trayectoria o formación..."
                    className="resize-y rounded-xl border border-[#c8cfca] bg-[#f6f3ed]/50 p-3 text-xs text-[#213b3d] outline-none focus:border-[#143f43]"
                  />
                </label>
                <button
                  type="submit"
                  className="bg-[#143f43] h-11 rounded-xl px-6 text-white text-xs font-semibold hover:bg-[#1d5559] transition-colors cursor-pointer mt-2"
                >
                  Enviar Postulación
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default CareersSection;

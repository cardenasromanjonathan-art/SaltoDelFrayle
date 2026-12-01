import React, { useState } from "react";
import { DirectionsSection } from "./DirectionsSection";
import { saveMessage } from "../lib/storageService";
import { MessageCircle, CheckCircle2 } from "lucide-react";

export const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    fecha: "",
    personas: "2",
    mensaje: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [savedId, setSavedId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const saved = await saveMessage({
      name: formData.nombre,
      email: formData.email,
      phone: formData.telefono,
      subject: `Reserva / Consulta (${formData.personas} personas)`,
      message: `${formData.mensaje} ${formData.fecha ? `[Fecha prevista: ${formData.fecha}]` : ''}`,
    });
    if (!saved) return;
    setSavedId(saved.id);
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `¡Hola El Salto del Fraile! Envié un mensaje desde su web (Código #${savedId || ''}) a nombre de ${formData.nombre}. Quisiera consultar disponibilidad.`
    );
    window.open(`https://wa.me/51999999999?text=${text}`, "_blank");
  };

  return (
    <div className="w-full flex flex-col bg-[#f6f3ed]">
      {/* Hero Header */}
      <section className="py-16 px-6 md:px-12 text-center bg-[#ebe5d9] border-b border-[#d6dcd4]">
        <span className="text-[#143f43] text-xs font-semibold tracking-widest uppercase">
          Conversemos
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-[#213b3d] mt-3 mb-4">
          Contacto y Reservas
        </h1>
        <p className="max-w-2xl mx-auto text-[#687674] text-base md:text-lg">
          Estamos listos para hacer de tu visita una experiencia inolvidable. Escríbenos o reserva tu mesa directamente.
        </p>
      </section>

      {/* Reservation & Contact Form */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-16 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="bg-white p-8 md:p-10 rounded-2xl border border-[#d6dcd4] shadow-sm">
          <h2 className="text-2xl font-serif text-[#213b3d] mb-2">Envíanos un mensaje</h2>
          <p className="text-sm text-[#687674] mb-6">
            Completa tus datos y nos pondremos en contacto contigo a la brevedad.
          </p>

          {submitted ? (
            <div className="p-8 bg-[#eef5f2] border border-[#bcd3c7] rounded-xl text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-serif text-2xl text-[#143f43] font-semibold">
                ¡Mensaje recibido con éxito!
              </h3>
              <p className="text-xs font-mono text-[#143f43]">
                Código de atención: <strong>{savedId}</strong>
              </p>
              <p className="text-sm text-[#687674]">
                Nos comunicaremos al correo <strong>{formData.email}</strong> o a tu teléfono para confirmar los detalles.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white rounded-xl text-xs font-semibold shadow hover:bg-[#20ba59] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Avisar por WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ nombre: "", email: "", telefono: "", fecha: "", personas: "2", mensaje: "" });
                  }}
                  className="text-xs font-semibold text-[#143f43] hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#213b3d] uppercase mb-1">
                  Nombre completo
                </label>
                <input
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Tu nombre y apellido"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#d6dcd4] text-sm focus:outline-none focus:border-[#143f43]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#213b3d] uppercase mb-1">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ejemplo@correo.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#d6dcd4] text-sm focus:outline-none focus:border-[#143f43]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#213b3d] uppercase mb-1">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    placeholder="+51 913 060 779"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#d6dcd4] text-sm focus:outline-none focus:border-[#143f43]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#213b3d] uppercase mb-1">
                    Fecha estimada
                  </label>
                  <input
                    type="date"
                    value={formData.fecha}
                    onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#d6dcd4] text-sm focus:outline-none focus:border-[#143f43]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#213b3d] uppercase mb-1">
                    Número de personas
                  </label>
                  <select
                    value={formData.personas}
                    onChange={(e) => setFormData({ ...formData, personas: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#d6dcd4] text-sm focus:outline-none focus:border-[#143f43]"
                  >
                    <option value="1">1 Persona</option>
                    <option value="2">2 Personas</option>
                    <option value="4">4 Personas</option>
                    <option value="6">6 Personas</option>
                    <option value="8+">8+ Personas (Evento)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#213b3d] uppercase mb-1">
                  Mensaje o requerimiento especial
                </label>
                <textarea
                  rows="4"
                  value={formData.mensaje}
                  onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                  placeholder="Indícanos si celebras alguna ocasión especial, alergias o consultas..."
                  className="w-full px-4 py-2.5 rounded-lg border border-[#d6dcd4] text-sm focus:outline-none focus:border-[#143f43]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="mt-2 w-full bg-[#143f43] text-white py-3 rounded-lg font-semibold text-sm hover:bg-[#213b3d] transition-colors"
              >
                Enviar Solicitud
              </button>
            </form>
          )}
        </div>

        {/* Contact info cards */}
        <div className="flex flex-col gap-6">
          <div className="bg-[#ebe5d9] p-8 rounded-2xl border border-[#d6dcd4]">
            <h3 className="text-xl font-serif text-[#213b3d] mb-4">Información Directa</h3>
            <ul className="flex flex-col gap-4 text-sm text-[#213b3d]">
              <li className="flex items-start gap-3">
                <span className="text-lg">📍</span>
                <div>
                  <strong>Dirección:</strong>
                  <p className="text-[#687674]">Playa La Herradura, Chorrillos, Lima – Perú</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">📞</span>
                <div>
                  <strong>Central de reservas:</strong>
                  <p className="text-[#687674]">(+51) 913 060 779 / (+51) 984 762 845</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">✉️</span>
                <div>
                  <strong>Correos:</strong>
                  <p className="text-[#687674]">reserva@elsaltodelfraile.com</p>
                  <p className="text-[#687674]">eventos@elsaltodelfraile.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg">⏰</span>
                <div>
                  <strong>Horarios de atención:</strong>
                  <p className="text-[#687674]">Lunes a Domingo: 12:00 m. a 11:00 p.m.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Directions component */}
      <DirectionsSection />
    </div>
  );
};

export default Contacto;

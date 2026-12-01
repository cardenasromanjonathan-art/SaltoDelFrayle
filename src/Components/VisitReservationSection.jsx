// src/Components/VisitReservationSection.jsx
import React, { useState, useMemo, useEffect } from "react";
import { saveReservation, getTableStatusList, useStorageVersion } from "../lib/storageService";
import { todayLocalISO } from "../lib/utils";
import {
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Lock,
  AlertCircle,
  CreditCard,
  QrCode,
  ShieldCheck,
  Clock,
  Compass,
  Users,
} from "lucide-react";

const ambienceShowcases = [
  {
    id: "terraza",
    label: "Terraza Frente al Mar",
    tag: "Primera Fila al Océano",
    desc: "Brisa marina directa, sonido del oleaje y vista privilegiada al mítico salto del fraile. Ideal para almuerzos soleados y atardeceres dorados.",
    image: "/img/Ambiente1.svg",
    capacityText: "Mesas de 2 a 14 comensales",
    highlight: "Vista Panorámica 180°",
    icon: "🌊",
  },
  {
    id: "salon",
    label: "Salón Histórico",
    tag: "Clásico & Climatizado",
    desc: "Arquitectura colonial en madera noble, iluminación cálida y amplios ventanales con vista a la bahía protegidos del viento.",
    image: "/img/Ambiente2.svg",
    capacityText: "Mesas de 2 a 16 comensales",
    highlight: "Elegancia y Confort Íntimo",
    icon: "🏛️",
  },
  {
    id: "lounge",
    label: "Bar & Lounge Panorámico",
    tag: "Coctelería & Atardecer",
    desc: "Música ambiental, boxes con cómodos sofás, piqueos marinos y la mejor coctelería con pisco catedral para contemplar la caída del sol.",
    image: "/img/La-mesa.svg",
    capacityText: "Mesas y boxes de 2 a 6 comensales",
    highlight: "Experiencia & Cocteles de Autor",
    icon: "🍸",
  },
];

const availableZones = [
  { id: "terraza", label: "Terraza Frente al Mar", desc: "Vista directa a la bahía y brisa marina.", icon: "🌊" },
  { id: "salon", label: "Salón Histórico", desc: "Climatizado, elegante y con encanto colonial.", icon: "🏛️" },
  { id: "lounge", label: "Bar & Lounge Panorámico", desc: "Ideal para cocteles al atardecer y piqueos.", icon: "🍸" },
];

const timeSlots = [
  { turn: "Almuerzo", hours: ["12:30 pm", "1:30 pm", "2:30 pm", "3:30 pm"] },
  { turn: "Cena & Atardecer", hours: ["6:30 pm", "7:30 pm", "8:30 pm", "9:30 pm"] },
];

export const VisitReservationSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("yape"); // 'yape' | 'tarjeta'
  const [operationCode, setOperationCode] = useState("");
  const [cardData, setCardData] = useState({ number: "", exp: "", cvv: "" });
  const [acceptPolicy, setAcceptPolicy] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    people: "4",
    date: todayLocalISO(),
    time: "1:30 pm",
    zone: "Terraza Frente al Mar",
    tableId: "",
    occasion: "Almuerzo Familiar",
    notes: "",
  });

  const [confirmedReservation, setConfirmedReservation] = useState(null);
  const dataVersion = useStorageVersion();

  // Consultar disponibilidad en tiempo real para la fecha, turno y zona seleccionados
  const tableStatusList = useMemo(() => {
    return getTableStatusList({
      date: formData.date,
      time: formData.time,
      zone: formData.zone,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dataVersion recalcula al llegar datos de la API
  }, [formData.date, formData.time, formData.zone, dataVersion]);

  // Si la mesa seleccionada ya no está disponible o no pertenece a la zona, auto-seleccionar una libre
  useEffect(() => {
    const isCurrentTableAvailable = tableStatusList.some(
      (t) => t.id === formData.tableId && t.isAvailable && t.capacity >= (parseInt(formData.people, 10) || 1)
    );
    if (!isCurrentTableAvailable) {
      const firstSuitable = tableStatusList.find(
        (t) => t.isAvailable && t.capacity >= (parseInt(formData.people, 10) || 1)
      );
      setFormData((prev) => ({
        ...prev,
        tableId: firstSuitable ? firstSuitable.id : "",
      }));
    }
  }, [tableStatusList, formData.people, formData.tableId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOpenWithZone = (zoneLabel, presetPeople = "4") => {
    setFormData((prev) => ({
      ...prev,
      zone: zoneLabel,
      people: presetPeople,
    }));
    setIsModalOpen(true);
    setConfirmedReservation(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.tableId) {
      alert("Por favor selecciona una mesa disponible para tu horario.");
      return;
    }

    if (!acceptPolicy) {
      alert("Debes aceptar la política de cancelación con 2 horas de anticipación.");
      return;
    }

    // Formatear fecha
    const dateParts = formData.date.split("-");
    const dateFormatted = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

    const paymentRef =
      paymentMethod === "yape"
        ? operationCode.trim() || `YAPE-${Math.floor(100000 + Math.random() * 900000)}`
        : `CARD-${Math.floor(100000 + Math.random() * 900000)}`;

    const newRes = await saveReservation({
      ...formData,
      dateFormatted,
      dateKey: dateParts[2],
      deposit: "S/ 50.00",
      depositState: "Pagado (Garantía)",
      paymentMethod: paymentMethod === "yape" ? "Yape / Plin" : "Tarjeta Débito/Crédito",
      paymentReference: paymentRef,
    });

    if (newRes) setConfirmedReservation(newRes);
  };

  const handleSendToWhatsApp = () => {
    if (!confirmedReservation) return;
    const text = encodeURIComponent(
      `¡Hola El Salto del Fraile! Confirmo mi reserva con garantía abonada:\n- Código: #${confirmedReservation.id}\n- Titular: ${confirmedReservation.name}\n- Mesa asignada: Mesa ${confirmedReservation.tableId} (${confirmedReservation.zone})\n- Fecha y Hora: ${confirmedReservation.date} a las ${confirmedReservation.time}\n- Personas: ${confirmedReservation.people}\n- Garantía pagada: S/ 50.00 (${confirmedReservation.paymentMethod} Ref: ${confirmedReservation.paymentReference})\n- Política: Conozco la cancelación gratuita hasta 2h antes.`
    );
    window.open(`https://wa.me/51999999999?text=${text}`, "_blank");
  };

  return (
    <section
      id="reservas"
      aria-labelledby="visit-reservation-title"
      className="relative w-full py-24 px-6 md:px-12 bg-[#0c2426] text-white overflow-hidden"
    >
      {/* Sutil halo ambiental de fondo */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#143f43] rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#e5b869] rounded-full blur-3xl opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">
        {/* Encabezado Concierge & Lujo */}
        <div className="text-center max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-[#e5b869]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#f6f3ed]">
              Experiencia & Hospitalidad Exclusiva
            </span>
          </div>

          <h2
            id="visit-reservation-title"
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#f6f3ed] leading-tight"
          >
            Tu Mesa Frente al Océano Pacífico
          </h2>

          <p className="mt-4 text-[#d7e2dc] text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Elige el ambiente ideal para tu velada. Garantizamos tu mesa específica en tiempo real con una garantía de S/ 50.00 descontable íntegramente de tu consumo.
          </p>
        </div>

        {/* ── SHOWCASE DE LOS 3 AMBIENTES ICÓNICOS ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-16">
          {ambienceShowcases.map((ambience) => (
            <article
              key={ambience.id}
              className="group bg-white/5 border border-white/15 rounded-3xl overflow-hidden backdrop-blur-md flex flex-col justify-between hover:bg-white/10 hover:border-[#e5b869]/50 transition-all duration-300 shadow-xl hover:-translate-y-1.5"
            >
              <div>
                {/* Imagen del Espacio */}
                <div className="h-56 relative overflow-hidden bg-[#0d2a2d]">
                  <img
                    src={ambience.image}
                    alt={ambience.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c2426] via-transparent to-black/30" />

                  {/* Badge de Zona */}
                  <div className="absolute top-3.5 left-3.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-[#e5b869] border border-white/15">
                    {ambience.tag}
                  </div>

                  <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-xs font-semibold text-white">
                    <span className="text-base">{ambience.icon}</span>
                    <span>{ambience.highlight}</span>
                  </div>
                </div>

                {/* Contenido del Ambiente */}
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#f6f3ed] group-hover:text-[#e5b869] transition-colors">
                    {ambience.label}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#cfdbd7] leading-relaxed font-light">
                    {ambience.desc}
                  </p>
                  <p className="mt-4 text-[11px] text-[#e5b869] font-medium flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    <span>{ambience.capacityText}</span>
                  </p>
                </div>
              </div>

              {/* Botón de Selección Directa */}
              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => handleOpenWithZone(ambience.label)}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#e5b869] hover:bg-[#d4a758] text-[#143f43] font-semibold text-xs tracking-wide shadow-md transition-all flex items-center justify-center gap-2 group-hover:shadow-lg cursor-pointer"
                >
                  <span>Reservar en {ambience.label.split(' ')[0]}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* ── BARRA DE COMPROMISO MUTUO & CONDICIONES CLARAS ── */}
        <div className="w-full max-w-5xl bg-white/5 border border-white/15 rounded-2xl p-6 backdrop-blur-md grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#d7e2dc]">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 text-[#e5b869] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <strong className="block text-[#f6f3ed] font-semibold text-sm mb-0.5">
                Mesa Específica Garantizada
              </strong>
              <p className="text-[#cfdbd7] leading-relaxed">
                Tu mesa queda bloqueada a tu nombre al instante. Sin esperas ni cambios de ubicación.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 text-[#e5b869] flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <strong className="block text-[#f6f3ed] font-semibold text-sm mb-0.5">
                Garantía de S/ 50.00 Descontable
              </strong>
              <p className="text-[#cfdbd7] leading-relaxed">
                El abono se descuenta al 100% de tu cuenta final de consumo en el restaurante.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 text-[#e5b869] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <strong className="block text-[#f6f3ed] font-semibold text-sm mb-0.5">
                Cancelación Flexible (2h antes)
              </strong>
              <p className="text-[#cfdbd7] leading-relaxed">
                Reembolso íntegro o reprogramación sin costo cancelando con al menos 2 horas de anticipación.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── MODAL DEL CONCIERGE DE RESERVAS ── */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl bg-white text-[#213b3d] rounded-3xl shadow-2xl border border-[#d6dcd4] p-6 md:p-8 my-8 max-h-[92vh] overflow-y-auto">
            {confirmedReservation ? (
              /* Pantalla de Éxito y Resumen */
              <div className="text-center py-6 animate-in fade-in zoom-in-95 duration-200">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                <h3 className="font-serif text-3xl font-semibold text-[#213b3d]">
                  ¡Reserva y Mesa Confirmadas!
                </h3>
                <p className="text-sm text-[#687674] mt-1 max-w-md mx-auto">
                  Tu mesa en <strong>{confirmedReservation.zone}</strong> ha sido bloqueada a tu nombre en El Salto del Fraile.
                </p>

                {/* Resumen */}
                <div className="mt-6 bg-[#f6f3ed] p-5 rounded-2xl border border-[#d6dcd4] text-left max-w-md mx-auto space-y-2.5 text-xs text-[#213b3d]">
                  <div className="flex justify-between pb-2 border-b border-[#d6dcd4]">
                    <span className="text-[#687674]">Código de Reserva:</span>
                    <span className="font-mono font-bold text-[#143f43] text-sm">
                      {confirmedReservation.id}
                    </span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#d6dcd4] bg-[#e5edea] p-2.5 rounded-xl">
                    <span className="text-[#143f43] font-semibold">Mesa Bloqueada:</span>
                    <span className="font-bold text-[#143f43]">
                      Mesa {confirmedReservation.tableId} ({confirmedReservation.zone})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#687674]">Titular:</span>
                    <span className="font-semibold">{confirmedReservation.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#687674]">Fecha y Horario:</span>
                    <span className="font-semibold">{confirmedReservation.date} · {confirmedReservation.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#687674]">Comensales:</span>
                    <span className="font-semibold">{confirmedReservation.people} personas</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-[#d6dcd4]">
                    <span className="text-[#687674]">Garantía Abonada:</span>
                    <span className="font-bold text-emerald-700">
                      S/ 50.00 ({confirmedReservation.paymentMethod})
                    </span>
                  </div>

                  {/* Recordatorio de 2 horas */}
                  <div className="mt-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 leading-relaxed text-[11px]">
                    <div className="flex items-center gap-1 font-semibold mb-0.5">
                      <Clock className="w-3.5 h-3.5 text-amber-800" />
                      <span>Política de Cancelación (2 horas de anticipación):</span>
                    </div>
                    Tus <strong>S/ 50.00</strong> se descontarán al 100% de tu consumo final. Si necesitas cancelar o reprogramar, recuerda hacerlo con al menos <strong>2 horas de anticipación</strong> para recibir la devolución total.
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleSendToWhatsApp}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs shadow-md transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar comprobante por WhatsApp</span>
                  </button>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#d6dcd4] text-[#213b3d] hover:bg-[#f6f3ed] font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Listo, cerrar ventana
                  </button>
                </div>
              </div>
            ) : (
              /* Formulario Concierge de Reserva */
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex items-start justify-between border-b border-[#d6dcd4] pb-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#143f43] tracking-wider">
                      Reserva en Vivo · {formData.zone}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#213b3d]">
                      Personaliza tu Visita al Salto
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="text-gray-400 hover:text-gray-600 text-2xl leading-none cursor-pointer"
                  >
                    ×
                  </button>
                </div>

                {/* Selector Rápido de Zona */}
                <div>
                  <label className="block text-xs font-semibold text-[#143f43] mb-2 uppercase tracking-wide">
                    1. Ambiente Seleccionado
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {availableZones.map((z) => (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, zone: z.label })}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          formData.zone === z.label
                            ? "border-[#143f43] bg-[#e5edea] ring-2 ring-[#143f43]/20"
                            : "border-[#d6dcd4] bg-white hover:border-[#143f43]/50"
                        }`}
                      >
                        <span className="text-lg block mb-0.5">{z.icon}</span>
                        <div className="font-serif font-semibold text-xs text-[#213b3d]">{z.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fecha, Horario y Personas */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#143f43] mb-1.5 uppercase tracking-wide">
                      Fecha
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      min={todayLocalISO()}
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#d6dcd4] focus:outline-none focus:border-[#143f43] bg-white text-[#213b3d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#143f43] mb-1.5 uppercase tracking-wide">
                      Horario / Turno
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#d6dcd4] focus:outline-none focus:border-[#143f43] bg-white text-[#213b3d]"
                    >
                      {timeSlots.map((slot) => (
                        <optgroup key={slot.turn} label={slot.turn}>
                          {slot.hours.map((h) => (
                            <option key={h} value={h}>{h}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#143f43] mb-1.5 uppercase tracking-wide">
                      Personas
                    </label>
                    <select
                      name="people"
                      value={formData.people}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#d6dcd4] focus:outline-none focus:border-[#143f43] bg-white text-[#213b3d]"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 20].map((n) => (
                        <option key={n} value={n}>{n} personas</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Selección Visual de Mesa */}
                <div className="bg-[#f6f3ed] p-4 rounded-2xl border border-[#d6dcd4]">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold text-[#143f43] uppercase tracking-wide">
                      2. Elige tu Mesa en {formData.zone}
                    </label>
                    <span className="text-[11px] text-[#687674]">
                      {formData.date} · {formData.time}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-48 overflow-y-auto pr-1">
                    {tableStatusList.map((table) => {
                      const partySize = parseInt(formData.people, 10) || 1;
                      const isTooSmall = table.capacity < partySize;
                      const isSelected = formData.tableId === table.id;

                      if (!table.isAvailable) {
                        return (
                          <div
                            key={table.id}
                            className="p-3 rounded-xl border border-red-200 bg-red-50/70 text-left opacity-75 cursor-not-allowed flex items-center justify-between"
                          >
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono font-bold text-xs text-red-800">
                                  Mesa {table.id}
                                </span>
                                <span className="text-[10px] px-1.5 py-0.2 rounded bg-red-200 text-red-900 font-semibold">
                                  Ocupada
                                </span>
                              </div>
                              <p className="text-[10px] text-red-700 mt-0.5 line-clamp-1">
                                {table.reason || 'Reservada para este horario'}
                              </p>
                            </div>
                            <Lock className="w-4 h-4 text-red-500 shrink-0" />
                          </div>
                        );
                      }

                      if (isTooSmall) {
                        return (
                          <div
                            key={table.id}
                            className="p-3 rounded-xl border border-gray-200 bg-gray-100 text-left opacity-60 cursor-not-allowed flex items-center justify-between"
                          >
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono font-semibold text-xs text-gray-700">
                                  Mesa {table.id}
                                </span>
                                <span className="text-[10px] text-gray-500">
                                  Máx {table.capacity} pers.
                                </span>
                              </div>
                              <p className="text-[10px] text-gray-500 mt-0.5">
                                Capacidad menor a {partySize} comensales
                              </p>
                            </div>
                            <AlertCircle className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          </div>
                        );
                      }

                      return (
                        <button
                          key={table.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, tableId: table.id })}
                          className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? "border-[#143f43] bg-white ring-2 ring-[#143f43] shadow-sm"
                              : "border-[#bcd3c7] bg-white hover:border-[#143f43]"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-xs text-[#143f43]">
                                Mesa {table.id}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                                ✓ Libre
                              </span>
                            </div>
                            <p className="text-[10px] text-[#687674] mt-0.5">
                              {table.view} · Hasta {table.capacity} pers.
                            </p>
                          </div>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? "border-[#143f43] bg-[#143f43] text-white" : "border-gray-300"
                          }`}>
                            {isSelected && <span className="text-[10px] font-bold">✓</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Datos de Contacto */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#143f43] mb-1.5">
                      Nombre y Apellido *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Ej. Carlos Mendoza"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#d6dcd4] focus:outline-none focus:border-[#143f43] bg-white text-[#213b3d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#143f43] mb-1.5">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+51 987 654 321"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#d6dcd4] focus:outline-none focus:border-[#143f43] bg-white text-[#213b3d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#143f43] mb-1.5">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="carlos@correo.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#d6dcd4] focus:outline-none focus:border-[#143f43] bg-white text-[#213b3d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#143f43] mb-1.5">
                      Motivo / Ocasión
                    </label>
                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#d6dcd4] focus:outline-none focus:border-[#143f43] bg-white text-[#213b3d]"
                    >
                      <option value="Almuerzo Familiar">Almuerzo Familiar</option>
                      <option value="Cumpleaños">Cumpleaños</option>
                      <option value="Aniversario / Cita">Aniversario / Cita Romántica</option>
                      <option value="Reunión de Negocios">Reunión de Negocios</option>
                      <option value="Turismo / Visita">Turismo / Visita a Lima</option>
                    </select>
                  </div>
                </div>

                {/* Cobro de Garantía de S/ 50.00 & Política de 2 Horas */}
                <div className="bg-[#f0f5f3] p-5 rounded-2xl border border-[#bcd3c7]">
                  <div className="flex items-center justify-between border-b border-[#bcd3c7] pb-3 mb-4">
                    <div>
                      <h4 className="font-serif text-base font-bold text-[#143f43] flex items-center gap-1.5">
                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                        Garantía de Mesa: S/ 50.00
                      </h4>
                      <p className="text-[11px] text-[#687674]">
                        Este monto se descuenta al 100% de tu cuenta final de consumo en el restaurante.
                      </p>
                    </div>
                    <span className="font-serif text-xl font-bold text-[#143f43] bg-white px-3 py-1 rounded-xl border border-[#bcd3c7]">
                      S/ 50.00
                    </span>
                  </div>

                  {/* Método de pago */}
                  <div className="space-y-3">
                    <label className="block text-xs font-semibold text-[#143f43]">
                      Selecciona medio de pago:
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("yape")}
                        className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                          paymentMethod === "yape"
                            ? "bg-[#742284] text-white border-[#742284] shadow-sm"
                            : "bg-white text-[#213b3d] border-[#d6dcd4]"
                        }`}
                      >
                        <QrCode className="w-4 h-4" />
                        <span>Yape / Plin</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod("tarjeta")}
                        className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                          paymentMethod === "tarjeta"
                            ? "bg-[#143f43] text-white border-[#143f43] shadow-sm"
                            : "bg-white text-[#213b3d] border-[#d6dcd4]"
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Tarjeta Débito / Crédito</span>
                      </button>
                    </div>

                    {paymentMethod === "yape" && (
                      <div className="p-3 bg-white rounded-xl border border-[#d6dcd4] text-xs space-y-2">
                        <div className="flex items-center justify-between text-[#213b3d]">
                          <span>Número Yape / Plin:</span>
                          <span className="font-mono font-bold text-sm text-[#742284]">913 060 779</span>
                        </div>
                        <div className="flex items-center justify-between text-[#687674] text-[11px]">
                          <span>Titular de la cuenta:</span>
                          <span className="font-semibold text-[#213b3d]">El Salto del Fraile S.A.C.</span>
                        </div>
                        <input
                          type="text"
                          required
                          placeholder="Ingresa número de operación o celular de envío (ej. 483921)"
                          value={operationCode}
                          onChange={(e) => setOperationCode(e.target.value)}
                          className="w-full mt-2 px-3 py-2 rounded-lg border border-[#d6dcd4] text-xs focus:outline-none focus:border-[#742284]"
                        />
                      </div>
                    )}

                    {paymentMethod === "tarjeta" && (
                      <div className="p-3 bg-white rounded-xl border border-[#d6dcd4] text-xs space-y-2">
                        <input
                          type="text"
                          placeholder="Número de tarjeta (ej. 4557 •••• •••• 1234)"
                          value={cardData.number}
                          onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-[#d6dcd4] text-xs"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="MM/AA"
                            value={cardData.exp}
                            onChange={(e) => setCardData({ ...cardData, exp: e.target.value })}
                            className="px-3 py-2 rounded-lg border border-[#d6dcd4] text-xs"
                          />
                          <input
                            type="password"
                            placeholder="CVV"
                            maxLength="4"
                            value={cardData.cvv}
                            onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                            className="px-3 py-2 rounded-lg border border-[#d6dcd4] text-xs"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Términos de cancelación con 2 horas de anticipación */}
                  <div className="mt-4 pt-3 border-t border-[#bcd3c7] flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id="accept-cancel-policy-modal"
                      checked={acceptPolicy}
                      onChange={(e) => setAcceptPolicy(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded text-[#143f43] focus:ring-[#143f43] cursor-pointer"
                    />
                    <label htmlFor="accept-cancel-policy-modal" className="text-[11px] text-[#213b3d] leading-relaxed cursor-pointer">
                      <strong>Política de Cancelación (2 horas de anticipación):</strong> Entiendo que para recibir el <strong>reembolso del 100%</strong> de mis S/ 50.00 o reprogramar sin costo, debo cancelar con un mínimo de <strong>2 horas de anticipación</strong> a mi horario de reserva. Pasadas las 2 horas previas o en caso de inasistencia, el depósito no es reembolsable.
                    </label>
                  </div>
                </div>

                {/* Botones de Envío */}
                <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#d6dcd4]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl border border-[#d6dcd4] text-[#687674] hover:text-[#213b3d] text-xs font-semibold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={!formData.tableId || !acceptPolicy}
                    className="px-6 py-2.5 rounded-xl bg-[#143f43] hover:bg-[#1d5559] disabled:opacity-50 text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
                  >
                    Abonar S/ 50.00 y Confirmar Reserva
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default VisitReservationSection;

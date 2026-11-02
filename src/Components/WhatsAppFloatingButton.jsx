// src/Components/WhatsAppFloatingButton.jsx
import React, { useState } from 'react';
import { MessageCircle, X, Send, Clock } from 'lucide-react';

export const WhatsAppFloatingButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const phoneNumber = '51999999999'; // Número comercial El Salto del Fraile

  const quickMessages = [
    { label: '🌊 Reservar mesa frente al mar', text: '¡Hola! Quisiera consultar disponibilidad para reservar una mesa frente al mar en El Salto del Fraile.' },
    { label: '🍽️ Consultar sobre la carta', text: '¡Hola! Deseo consultar la carta del día y recomendaciones del chef.' },
    { label: '⛰️ Horario del Salto del Fraile', text: '¡Hola! Quisiera saber los horarios de la representación del tradicional salto del fraile este fin de semana.' },
    { label: '💍 Eventos y celebraciones', text: '¡Hola! Deseo cotizar un evento privado / cena de celebración en sus terrazas.' },
  ];

  const sendToWhatsApp = (text) => {
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank');
    setIsOpen(false);
    setCustomMsg('');
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customMsg.trim()) return;
    sendToWhatsApp(customMsg);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Popover Window */}
      {isOpen && (
        <div className="mb-4 w-[340px] md:w-[380px] bg-white rounded-2xl shadow-2xl border border-[#d6dcd4] overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-[#143f43] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#f6f3ed] text-[#143f43] flex items-center justify-center font-serif font-bold text-lg">
                  SF
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-base leading-tight">El Salto del Fraile</h4>
                <p className="text-[11px] text-[#cfdbd7] flex items-center gap-1">
                  <Clock className="w-3 h-3 text-green-400" /> Atención directa en línea
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Cerrar chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#f6f3ed]/60 max-h-[360px] overflow-y-auto">
            <div className="bg-white p-3.5 rounded-2xl rounded-tl-none border border-[#d6dcd4] shadow-sm text-xs text-[#213b3d] leading-relaxed mb-4">
              <p className="font-semibold text-[#143f43] mb-1">¡Bienvenido a El Salto del Fraile! 🌊</p>
              ¿Cómo podemos ayudarte hoy? Elige una opción rápida o escríbenos tu consulta:
            </div>

            <div className="flex flex-col gap-2 mb-3">
              {quickMessages.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => sendToWhatsApp(item.text)}
                  className="text-left px-3 py-2.5 rounded-xl bg-white hover:bg-[#e5edea] border border-[#d6dcd4] hover:border-[#143f43] text-xs font-medium text-[#213b3d] hover:text-[#143f43] transition-all shadow-sm flex items-center justify-between group"
                >
                  <span>{item.label}</span>
                  <Send className="w-3 h-3 text-[#687674] group-hover:text-[#143f43] group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Footer Input */}
          <form onSubmit={handleCustomSubmit} className="p-3 bg-white border-t border-[#d6dcd4] flex items-center gap-2">
            <input
              type="text"
              placeholder="Escribe tu mensaje..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="flex-1 px-3 py-2 text-xs rounded-full bg-[#f6f3ed] border border-[#d6dcd4] focus:outline-none focus:border-[#143f43] text-[#213b3d]"
            />
            <button
              type="submit"
              disabled={!customMsg.trim()}
              className="p-2 rounded-full bg-[#143f43] text-white hover:bg-[#1d5559] disabled:opacity-40 transition-colors"
              aria-label="Enviar a WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        aria-label="Contactar por WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[9px] font-bold text-white items-center justify-center">
            1
          </span>
        </span>
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="hidden sm:inline font-semibold text-xs tracking-wide">
          {isOpen ? 'Cerrar' : '¿Reservas por WhatsApp?'}
        </span>
      </button>
    </div>
  );
};

export default WhatsAppFloatingButton;

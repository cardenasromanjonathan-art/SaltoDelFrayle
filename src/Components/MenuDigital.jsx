// src/Components/MenuDigital.jsx
import React, { useState, useMemo } from 'react';
import { getMenuItems, useStorageVersion } from '../lib/storageService';
import {
  Search,
  Sparkles,
  X,
  Utensils,
  GlassWater,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Award,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const categories = [
  { id: 'all', label: 'Toda la Carta' },
  { id: 'ceviches', label: 'Ceviches & Tiraditos' },
  { id: 'marinos', label: 'Pescados & Mariscos' },
  { id: 'criollos', label: 'Carnes & Criollos' },
  { id: 'cocteles', label: 'Coctelería de Autor' },
  { id: 'postres', label: 'Postres Artesanales' },
];

const quickSearchTags = [
  'Ceviche tradicional',
  'Arroz con mariscos',
  'Lomo saltado',
  'Pisco Sour',
  'Suspiro limeño',
];

export const MenuDigital = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyRecommended, setOnlyRecommended] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);

  const dataVersion = useStorageVersion();
  // eslint-disable-next-line react-hooks/exhaustive-deps -- dataVersion recalcula al llegar datos de la API
  const menuItems = useMemo(() => getMenuItems(), [dataVersion]);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.tags && item.tags.some((t) => t.toLowerCase().includes(query))) ||
        (item.allergens && item.allergens.some((a) => a.toLowerCase().includes(query)));
      const matchesRec =
        !onlyRecommended || (item.tags && item.tags.includes('Recomendado'));
      return matchesCategory && matchesQuery && matchesRec;
    });
  }, [menuItems, selectedCategory, searchQuery, onlyRecommended]);

  const handleWhatsAppOrder = (dish) => {
    const text = encodeURIComponent(
      `¡Hola El Salto del Fraile! Quisiera hacer una consulta o reserva para disfrutar del plato: *${dish.name}* (S/ ${dish.price.toFixed(2)}).`
    );
    window.open(`https://wa.me/51999999999?text=${text}`, '_blank');
  };

  return (
    <div className="w-full min-h-screen bg-[#f6f3ed] flex flex-col font-sans">
      {/* ── 1. CABECERA INMERSIVA GASTRONÓMICA ── */}
      <section className="relative min-h-[460px] md:min-h-[500px] flex items-center justify-center overflow-hidden bg-[#0d2a2d] text-white">
        {/* Fondo con atmósfera cálida y marina */}
        <div className="absolute inset-0 z-0">
          <img
            src="/img/La-mesa.svg"
            alt="Mesa preparada frente al mar en El Salto del Fraile"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d2a2d] via-[#0d2a2d]/85 to-black/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center flex flex-col items-center">
          {/* Badge de distinción */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4 shadow-sm">
            <Award className="w-3.5 h-3.5 text-[#e5b869]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#f6f3ed]">
              Cocina Marina Costeña & Tradición
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-[#f6f3ed] leading-tight">
            La Mesa del Pacífico
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-[#d7e2dc] text-sm sm:text-base md:text-lg font-light leading-relaxed">
            Pesca artesanal del día traída desde el muelle de Chorrillos, recetas que honran el sabor criollo y coctelería de autor con pisco 100% puro.
          </p>

          {/* Recomendación del Chef */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#143f43]/80 backdrop-blur-md border border-[#e5b869]/40 text-xs text-[#e5b869] shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#e5b869]" />
            <span>Recomendación de temporada: <strong>Ceviche Tradicional El Fraile</strong> con Pesca Fresca</span>
          </div>

          {/* Sellos de garantía culinaria */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-[#cfdbd7]">
            <span className="flex items-center gap-1.5">
              <Utensils className="w-4 h-4 text-[#e5b869]" /> Pesca del día artesanal
            </span>
            <span className="flex items-center gap-1.5">
              <GlassWater className="w-4 h-4 text-[#e5b869]" /> Pisco quebranta seleccionado
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#e5b869]" /> Recetas tradicionales limeñas
            </span>
          </div>
        </div>
      </section>

      {/* ── 2. BARRA DE EXPLORACIÓN CULINARIA & BUSCADOR ELEGANTE ── */}
      <section className="relative z-20 -mt-8 max-w-5xl mx-auto px-6 w-full">
        {/* Caja de Búsqueda Estilo Concierge */}
        <div className="bg-white rounded-2xl p-4 md:p-5 shadow-xl border border-[#d6dcd4]">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 absolute left-4 text-[#143f43]" />
            <input
              type="text"
              placeholder="¿Qué te provoca disfrutar hoy? Ej: Ceviche, Pulpo a la brasa, Arroz con mariscos, Pisco Sour..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3 rounded-xl bg-[#f6f3ed]/60 text-sm md:text-base text-[#213b3d] placeholder:text-[#8a9895] outline-none border border-[#d6dcd4] focus:border-[#143f43] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-gray-400 hover:text-gray-700 p-1"
                aria-label="Borrar búsqueda"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sugerencias Rápidas de Antojos */}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#687674] font-medium mr-1">Antojos sugeridos:</span>
            {quickSearchTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSearchQuery(tag)}
                className="px-2.5 py-1 rounded-lg bg-[#f6f3ed] hover:bg-[#e5edea] text-[#143f43] font-medium transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. PESTAÑAS DE MENÚ CON ESTILO EDITORIAL ── */}
      <section className="sticky top-20 z-30 bg-[#f6f3ed]/95 backdrop-blur-md border-b border-[#d6dcd4] mt-8 py-3 px-6 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Categorías Principales */}
          <nav
            aria-label="Categorías de la carta"
            className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none w-full md:w-auto"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#143f43] text-white shadow-sm'
                      : 'text-[#687674] hover:text-[#143f43] hover:bg-white/70'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>

          {/* Filtro Rápido Chef */}
          <button
            type="button"
            onClick={() => setOnlyRecommended(!onlyRecommended)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              onlyRecommended
                ? 'bg-[#e5b869] text-[#143f43] border-[#e5b869] shadow-sm'
                : 'bg-white text-[#687674] border-[#d6dcd4] hover:border-[#143f43] hover:text-[#143f43]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Favoritos del Chef</span>
          </button>
        </div>
      </section>

      {/* ── 4. GRILLA GASTRONÓMICA DE PLATOS ── */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 py-10 w-full flex-1">
        {/* Cabecera de resultados */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-[#d6dcd4]">
          <p className="text-xs md:text-sm text-[#687674]">
            Mostrando{' '}
            <span className="font-semibold text-[#143f43]">
              {filteredItems.length}
            </span>{' '}
            creaciones culinarias preparadas al momento
          </p>

          <Link
            to="/#reservas"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#143f43] hover:text-[#213b3d] hover:underline"
          >
            <span>Reservar mesa frente al mar para saborear la carta</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Estado vacío si no hay coincidencias */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-[#d6dcd4] p-8 max-w-lg mx-auto">
            <Utensils className="w-12 h-12 text-[#687674] mx-auto mb-3 opacity-30" />
            <h3 className="font-serif text-2xl text-[#213b3d] font-semibold">
              No encontramos platos con esa búsqueda
            </h3>
            <p className="text-xs text-[#687674] mt-2 leading-relaxed">
              Prueba buscando por términos más generales como "ceviche", "pescado" o explorando otra categoría.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setOnlyRecommended(false);
              }}
              className="mt-5 px-5 py-2.5 bg-[#143f43] text-white rounded-xl text-xs font-semibold hover:bg-[#1d5559] transition-colors"
            >
              Ver toda la carta completa
            </button>
          </div>
        ) : (
          /* Grid de tarjetas refinadas */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((dish) => (
              <article
                key={dish.id}
                className="bg-white rounded-2xl border border-[#d6dcd4] overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
                <div>
                  {/* Foto con Badges y Precio */}
                  <div className="h-52 relative overflow-hidden bg-[#e5edea]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-75" />

                    {/* Tags */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {dish.tags?.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full shadow-sm ${
                            tag === 'Recomendado'
                              ? 'bg-[#143f43] text-white'
                              : tag === 'Especialidad'
                              ? 'bg-[#e5b869] text-[#143f43]'
                              : 'bg-white/95 text-[#213b3d]'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Precio Prominente */}
                    <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-xl shadow-md text-[#143f43] font-serif font-bold text-lg">
                      S/ {dish.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Información Culinaria */}
                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-semibold text-[#213b3d] group-hover:text-[#143f43] transition-colors leading-tight">
                      {dish.name}
                    </h3>
                    <p className="mt-2.5 text-xs text-[#687674] leading-relaxed line-clamp-3">
                      {dish.description}
                    </p>

                    {dish.allergens?.length > 0 && (
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#8a9895]">
                        <span className="font-semibold text-[#687674]">Alérgenos:</span>
                        <span>{dish.allergens.join(', ')}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Acciones de Tarjeta */}
                <div className="p-6 pt-0 border-t border-[#f6f3ed] mt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedDish(dish)}
                    className="text-xs font-semibold text-[#143f43] hover:text-[#213b3d] hover:underline"
                  >
                    Maridaje & Historia →
                  </button>

                  <button
                    type="button"
                    onClick={() => handleWhatsAppOrder(dish)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#e5edea] hover:bg-[#143f43] text-[#143f43] hover:text-white text-xs font-semibold transition-colors"
                    title="Preguntar por este plato en WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Consultar</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* ── 5. MODAL DE FICHA CULINARIA & MARIDAJE ── */}
      {selectedDish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#d6dcd4] animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabecera Modal */}
            <div className="relative h-60 bg-[#143f43]">
              <img
                src={selectedDish.image}
                alt={selectedDish.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors cursor-pointer"
                aria-label="Cerrar ficha"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-xl text-[#143f43] font-serif font-bold text-xl shadow-md">
                S/ {selectedDish.price.toFixed(2)}
              </div>
            </div>

            {/* Contenido Modal */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-2">
                {selectedDish.tags?.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#e5edea] text-[#143f43]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <h2 className="font-serif text-3xl font-bold text-[#213b3d]">
                {selectedDish.name}
              </h2>

              <p className="mt-3 text-sm text-[#687674] leading-relaxed">
                {selectedDish.description}
              </p>

              {/* Historia y tradición */}
              {selectedDish.history && (
                <div className="mt-4 p-4 rounded-2xl bg-[#f6f3ed] border border-[#d6dcd4] text-xs text-[#213b3d] leading-relaxed">
                  <span className="font-semibold text-[#143f43] block mb-1">
                    📜 Historia de la Receta:
                  </span>
                  {selectedDish.history}
                </div>
              )}

              {/* Alérgenos */}
              {selectedDish.allergens?.length > 0 && (
                <div className="mt-4 flex items-center gap-2 text-xs text-[#687674]">
                  <span className="font-semibold text-[#213b3d]">Alérgenos e ingredientes:</span>
                  <span>{selectedDish.allergens.join(', ')}</span>
                </div>
              )}

              {/* Botones de acción del modal */}
              <div className="mt-8 pt-4 border-t border-[#d6dcd4] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-[#687674] hover:text-[#213b3d]"
                >
                  Cerrar
                </button>

                <button
                  type="button"
                  onClick={() => handleWhatsAppOrder(selectedDish)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#143f43] hover:bg-[#1d5559] text-white text-xs font-semibold shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Preguntar por este plato en WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuDigital;

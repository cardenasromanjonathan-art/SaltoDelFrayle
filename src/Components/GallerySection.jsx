// src/Components/GallerySection.jsx
import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";

const fullGallery = [
  {
    src: "/img/07-1.svg",
    alt: "Paisaje a orillas del Pacífico y el malecón de La Herradura",
    caption: "A orillas del Pacífico",
    category: "vistas",
    description: "La incomparable vista de la bahía de Chorrillos y el sonido del mar que acompaña cada una de nuestras veladas.",
  },
  {
    src: "/img/Representación del salto.svg",
    alt: "Representación del legendario Salto del Fraile",
    caption: "La Leyenda del Fraile",
    category: "historia",
    description: "Homenaje al amor prohibido de Francisco y Clara; una tradición limeña inmortalizada en cada salto hacia las olas.",
  },
  {
    src: "/img/07-2.svg",
    alt: "Comida marina preparada en nuestra cocina artesanal",
    caption: "Nuestra cocina marina",
    category: "gastronomia",
    description: "Ceviches con pesca del día, mariscos salteados al fuego vivo y recetas con décadas de perfeccionamiento.",
  },
  {
    src: "/img/La-mesa.svg",
    alt: "Mesa preparada con vista panorámica al mar",
    caption: "La mesa te espera",
    category: "ambientes",
    description: "Ambientes cálidos y acogedores, diseñados tanto para almuerzos familiares como para veladas románticas.",
  },
  {
    src: "/img/Ambiente1.svg",
    alt: "Terraza exterior frente al acantilado",
    caption: "Terraza del Fraile",
    category: "ambientes",
    description: "Brisa marina directa, atardeceres dorados y la mejor coctelería para contemplar la caída del sol.",
  },
  {
    src: "/img/Ambiente2.svg",
    alt: "Salón principal y arquitectura clásica",
    caption: "Salón Histórico",
    category: "ambientes",
    description: "Detalles en madera rústica, elementos náuticos y un espacio climatizado con vista a la costa.",
  },
  {
    src: "/img/07-3.svg",
    alt: "Banquete y platos para compartir",
    caption: "Celebración y Encuentro",
    category: "gastronomia",
    description: "El placer de brindar con un Pisco Sour bien frío y compartir un arroz con mariscos en su punto.",
  },
  {
    src: "/img/Nuestro-restaurante-inicio.svg",
    alt: "Fachada emblemática sobre las rocas de La Herradura",
    caption: "Emblema de Lima",
    category: "historia",
    description: "Uno de los restaurantes más icónicos del litoral peruano, guardián de memorias desde el siglo pasado.",
  },
];

export const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos = activeCategory === "all"
    ? fullGallery
    : fullGallery.filter((p) => p.category === activeCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length);
  }, [lightboxIndex, filteredPhotos.length]);

  const prevPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  }, [lightboxIndex, filteredPhotos.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, nextPhoto, prevPhoto]);

  return (
    <>
      <section
        id="galeria"
        aria-labelledby="gallery-heading"
        className="flex flex-col items-start gap-8 px-6 md:px-[72px] py-20 relative self-stretch w-full bg-[#f6f3ed]"
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 w-full">
          <div className="flex flex-col items-start gap-3 flex-1">
            <p className="text-[#143f43] font-semibold text-xs tracking-widest uppercase">
              07 / UNA MIRADA AL SALTO
            </p>
            <h2
              id="gallery-heading"
              className="text-[#213b3d] font-serif text-4xl md:text-5xl font-medium tracking-tight"
            >
              El paisaje también se comparte.
            </h2>
            <p className="text-[#687674] text-sm md:text-base max-w-xl">
              Descubre los rincones de nuestro restaurante, la magia del océano Pacífico y la leyenda que nos envuelve.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {[
              { id: "all", label: "Todas" },
              { id: "ambientes", label: "Espacios" },
              { id: "gastronomia", label: "Gastronomía" },
              { id: "historia", label: "Historia" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#143f43] text-white shadow-sm"
                    : "bg-white text-[#687674] border border-[#d6dcd4] hover:border-[#143f43] hover:text-[#143f43]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-4">
          {filteredPhotos.map((item, index) => (
            <figure
              key={item.caption + index}
              onClick={() => openLightbox(index)}
              className="group relative h-72 rounded-2xl overflow-hidden bg-[#e5edea] border border-[#d6dcd4] shadow-sm cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 text-white p-2 rounded-full backdrop-blur-sm">
                <Maximize2 className="w-4 h-4" />
              </div>

              <figcaption className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#e5b869] block mb-1">
                  {item.category === "historia" ? "Leyenda Viva" : item.category === "gastronomia" ? "Cocina" : "Espacio"}
                </span>
                <h3 className="font-serif text-lg font-medium leading-tight">
                  {item.caption}
                </h3>
                <p className="text-[11px] text-gray-200 line-clamp-1 mt-0.5">
                  {item.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-50 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Cerrar visor"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 text-white p-3 rounded-full bg-black/50 hover:bg-black/80 transition-colors"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 text-white p-3 rounded-full bg-black/50 hover:bg-black/80 transition-colors"
            aria-label="Foto siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content */}
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-h-[70vh] flex items-center justify-center overflow-hidden rounded-xl bg-black/40">
              <img
                src={filteredPhotos[lightboxIndex].src}
                alt={filteredPhotos[lightboxIndex].alt}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
              />
            </div>

            {/* Caption & Counter */}
            <div className="mt-6 text-center text-white max-w-2xl px-4">
              <span className="text-xs font-semibold text-[#e5b869] tracking-wider uppercase">
                Foto {lightboxIndex + 1} de {filteredPhotos.length}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl mt-1">
                {filteredPhotos[lightboxIndex].caption}
              </h3>
              <p className="mt-2 text-sm text-gray-300 leading-relaxed">
                {filteredPhotos[lightboxIndex].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GallerySection;

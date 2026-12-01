// Datos fijos del restaurante, compartidos por el frontend y la API (server/index.js).
// La API los usa solo para poblar la base de datos la primera vez.

// Inventario maestro de mesas de El Salto del Fraile
export const masterTables = [
  // Terraza Frente al Mar
  { id: 'T-01', number: '01', zone: 'Terraza Frente al Mar', capacity: 2, view: 'Primera fila frente al mar', icon: '🌊' },
  { id: 'T-02', number: '02', zone: 'Terraza Frente al Mar', capacity: 4, view: 'Vista panorámica al salto', icon: '🌊' },
  { id: 'T-03', number: '03', zone: 'Terraza Frente al Mar', capacity: 4, view: 'Primera fila frente al mar', icon: '🌊' },
  { id: 'T-04', number: '04', zone: 'Terraza Frente al Mar', capacity: 6, view: 'Mesa familiar junto al barandal', icon: '🌊' },
  { id: 'T-05', number: '05', zone: 'Terraza Frente al Mar', capacity: 8, view: 'Terraza alta con pérgola', icon: '🌊' },
  { id: 'T-06', number: '06', zone: 'Terraza Frente al Mar', capacity: 14, view: 'Mesa imperial exterior panorámica', icon: '🌊' },

  // Salón Histórico
  { id: 'S-01', number: '01', zone: 'Salón Histórico', capacity: 2, view: 'Rincón íntimo con luz tenue', icon: '🏛️' },
  { id: 'S-02', number: '02', zone: 'Salón Histórico', capacity: 4, view: 'Frente a ventanal central', icon: '🏛️' },
  { id: 'S-03', number: '03', zone: 'Salón Histórico', capacity: 4, view: 'Junto a arquería colonial', icon: '🏛️' },
  { id: 'S-04', number: '04', zone: 'Salón Histórico', capacity: 6, view: 'Zona chimenea / tradicional', icon: '🏛️' },
  { id: 'S-05', number: '05', zone: 'Salón Histórico', capacity: 8, view: 'Mesa grande familiar climatizada', icon: '🏛️' },
  { id: 'S-06', number: '06', zone: 'Salón Histórico', capacity: 16, view: 'Mesa presidencial privada', icon: '🏛️' },

  // Bar & Lounge Panorámico
  { id: 'L-01', number: '01', zone: 'Bar & Lounge Panorámico', capacity: 2, view: 'Mesa alta frente a la barra', icon: '🍸' },
  { id: 'L-02', number: '02', zone: 'Bar & Lounge Panorámico', capacity: 4, view: 'Box lounge con sofás y vista', icon: '🍸' },
  { id: 'L-03', number: '03', zone: 'Bar & Lounge Panorámico', capacity: 4, view: 'Box lounge vista al atardecer', icon: '🍸' },
  { id: 'L-04', number: '04', zone: 'Bar & Lounge Panorámico', capacity: 6, view: 'Zona de coctelería y música marina', icon: '🍸' },
];

// Menú gastronómico oficial de El Salto del Fraile
export const initialMenuData = [
  {
    id: 'cev-clasico',
    category: 'ceviches',
    name: 'Ceviche Tradicional El Fraile',
    price: 58.0,
    tags: ['Recomendado', 'Marino', 'Especialidad'],
    description: 'Pesca del día en cubos, leche de tigre al ají limo, choclo tierno desgranado, camote glaseado y canchita chulpi.',
    allergens: ['Pescado'],
    spicyLevel: 2,
    image: '/img/07-2.svg',
    history: 'Inspirado en la receta costeña de 1970, homenaje a los pescadores de la bahía de Chorrillos.',
  },
  {
    id: 'tir-apaltado',
    category: 'ceviches',
    name: 'Tiradito Apaltado al Ají Amarillo',
    price: 62.0,
    tags: ['Favorito', 'Marino'],
    description: 'Láminas de corvina fresca, crema sedosa de ají amarillo sin picor excesivo, láminas de palta fuerte y alcaparras crocantes.',
    allergens: ['Pescado'],
    spicyLevel: 1,
    image: '/img/07-1.svg',
    history: 'Unión de técnicas nikkei y la nobleza del ají amarillo peruano.',
  },
  {
    id: 'cev-mixto',
    category: 'ceviches',
    name: 'Ceviche Mixto con Chicharrón de Calamar',
    price: 65.0,
    tags: ['Recomendado', 'Crocante'],
    description: 'Pesca fresca, langostinos y pulpo marinados en leche de tigre al cilantro, coronado con calamares crocantes.',
    allergens: ['Pescado', 'Mariscos', 'Gluten'],
    spicyLevel: 2,
    image: '/img/07-3.svg',
  },
  {
    id: 'arr-mariscos',
    category: 'marinos',
    name: 'Arroz con Mariscos a la Limeña',
    price: 66.0,
    tags: ['Recomendado', 'Marino'],
    description: 'Arroz al dente con aderezo criollo, cerveza negra, culantro, pimientos, pulpo, langostinos, calamares y conchas de abanico.',
    allergens: ['Mariscos', 'Moluscos'],
    spicyLevel: 1,
    image: '/img/La-mesa.svg',
  },
  {
    id: 'tac-mariscos',
    category: 'marinos',
    name: 'Tacu Tacu en Salsa de Mariscos',
    price: 69.0,
    tags: ['Tradicional', 'Contundente'],
    description: 'Clásico tacu tacu de frejoles criollos dorado al sartén, bañado en salsa cremosa de bisque y mariscos flambeados con pisco.',
    allergens: ['Mariscos', 'Lácteos'],
    spicyLevel: 1,
    image: '/img/Ambiente1.svg',
  },
  {
    id: 'pes-chorrillana',
    category: 'marinos',
    name: 'Pesca Entera a la Chorrillana',
    price: 74.0,
    tags: ['Histórico', 'Chorrillos'],
    description: 'Filete de pesca blanca artesanal a la plancha sobre un salteado jugoso de cebollas moradas, tomate fresco, ají amarillo y vino blanco.',
    allergens: ['Pescado'],
    spicyLevel: 1,
    image: '/img/07-2.svg',
  },
  {
    id: 'lom-saltado',
    category: 'criollos',
    name: 'Lomo Saltado con Papas Amarillas Nativas',
    price: 68.0,
    tags: ['Clásico', 'Criollo'],
    description: 'Lomo fino angus flambeado al wok con cebolla, tomate, ají amarillo y fondo de res, acompañado de papas amarillas fritas y arroz.',
    allergens: ['Soja', 'Gluten'],
    spicyLevel: 1,
    image: '/img/Ambiente2.svg',
  },
  {
    id: 'sec-res',
    category: 'criollos',
    name: 'Seco de Asado de Tira al Culantro',
    price: 72.0,
    tags: ['Criollo', 'Horneado'],
    description: 'Asado de tira cocinado a fuego lento durante 8 horas en reducción de chicha de jora y culantro fresco, con frijoles y arroz con choclo.',
    allergens: ['Sulfitos'],
    spicyLevel: 0,
    image: '/img/07-3.svg',
  },
  {
    id: 'pisco-sour',
    category: 'cocteles',
    name: 'Pisco Sour Catedral Quebranta',
    price: 36.0,
    tags: ['Coctel Bandera', 'Pisco'],
    description: 'Pisco puro quebranta seleccionado, zumo de limón fresco recién exprimido, jarabe de goma artesanal y amargo de angostura.',
    allergens: ['Huevo'],
    spicyLevel: 0,
    image: '/img/La-mesa.svg',
  },
  {
    id: 'chilcano-maracuya',
    category: 'cocteles',
    name: 'Chilcano de Maracuyá & Hierbaluisa',
    price: 34.0,
    tags: ['Refrescante', 'Pisco'],
    description: 'Pisco acholado macerado en hierbaluisa, pulpa de maracuyá fresca, ginger ale artesanal y rodaja de lima.',
    allergens: [],
    spicyLevel: 0,
    image: '/img/07-1.svg',
  },
  {
    id: 'coctel-fraile',
    category: 'cocteles',
    name: 'El Salto Místico (Firma del Bar)',
    price: 39.0,
    tags: ['De Autor', 'Exclusivo'],
    description: 'Ron añejo, licor de café peruano, cordial de piña asada, toque de agua marina aromatizada y humo de romero.',
    allergens: [],
    spicyLevel: 0,
    image: '/img/Representación del salto.svg',
  },
  {
    id: 'sus-limena',
    category: 'postres',
    name: 'Suspiro a la Limeña Clásico',
    price: 24.0,
    tags: ['Dulce Tradicional'],
    description: 'Manjar blanco de leche evaporada y condensada con yemas de corral, coronado con merengue al oporto y canela molida.',
    allergens: ['Lácteos', 'Huevo'],
    spicyLevel: 0,
    image: '/img/La-mesa.svg',
  },
  {
    id: 'tres-leches',
    category: 'postres',
    name: 'Tres Leches de Algarrobina y Cacao',
    price: 26.0,
    tags: ['Innovación'],
    description: 'Bizcochuelo bañado en salsa de tres leches infusionada con algarrobina norteña y nibs de cacao cusqueño al 70%.',
    allergens: ['Lácteos', 'Gluten', 'Huevo'],
    spicyLevel: 0,
    image: '/img/07-2.svg',
  },
];

export function getShiftFromTime(timeString) {
  if (!timeString) return 'almuerzo';
  const lower = timeString.toLowerCase();
  if (lower.includes('pm')) {
    const hour = parseInt(lower.split(':')[0], 10);
    // 12 pm a 4 pm = almuerzo; 6 pm a 11 pm = cena
    if (hour === 12 || (hour >= 1 && hour <= 5)) return 'almuerzo';
    return 'cena';
  }
  return 'almuerzo';
}


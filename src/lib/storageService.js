// src/lib/storageService.js
// Servicio unificado de persistencia local y eventos reactivos

import {
  contactMessages as defaultMessages,
  jobApplication as defaultJobApp,
  newsletterSubscriber as defaultNewsletter,
  reservationRequests as defaultReservations,
} from '../Components/AdminSampleData';

const KEYS = {
  RESERVATIONS: 'sdf_reservations_v1',
  MESSAGES: 'sdf_messages_v1',
  APPLICATIONS: 'sdf_applications_v1',
  SUBSCRIBERS: 'sdf_subscribers_v1',
  MENU: 'sdf_menu_v1',
  BLOCKED_TABLES: 'sdf_blocked_tables_v1',
};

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

// Asignar mesas iniciales a las reservas de ejemplo si no las tienen
const initialReservationsWithTables = defaultReservations.map((r, i) => {
  const tableAssignments = ['T-06', 'S-06', 'T-05', 'S-05'];
  const tableId = tableAssignments[i % tableAssignments.length];
  const table = masterTables.find((t) => t.id === tableId);
  return {
    ...r,
    tableId: r.tableId || tableId,
    tableName: r.tableName || `${table?.zone} (${tableId})`,
  };
});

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

// Helper seguro para localStorage
function safeGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Error reading ${key} from storage:`, err);
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('app_storage_updated', { detail: { key } }));
  } catch (err) {
    console.warn(`Error writing ${key} to storage:`, err);
  }
}

// Siguiente ID correlativo (ej. R-027) a partir del número más alto existente.
// No se usa la cantidad de registros: al borrar uno se repetirían IDs.
function nextSequentialId(list, prefix) {
  const pattern = new RegExp(`^${prefix}-(\\d+)$`);
  const max = list.reduce((acc, item) => {
    const match = String(item?.id || '').match(pattern);
    return match ? Math.max(acc, parseInt(match[1], 10)) : acc;
  }, 0);
  return `${prefix}-${String(max + 1).padStart(3, '0')}`;
}

// ──────────────────────────────────────────
// Normalización de Horario y Turno
// ──────────────────────────────────────────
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

// ──────────────────────────────────────────
// Mesas y Control de Disponibilidad
// ──────────────────────────────────────────
export function getTables() {
  return masterTables;
}

export function getBlockedTables() {
  return safeGet(KEYS.BLOCKED_TABLES, []);
}

export function toggleBlockTable({ tableId, date, shift = 'all', reason = 'Mantenimiento / Uso Interno' }) {
  const current = getBlockedTables();
  const existingIndex = current.findIndex(
    (b) => b.tableId === tableId && (b.date === date || b.date === 'all') && (b.shift === shift || b.shift === 'all')
  );

  let updated;
  if (existingIndex >= 0) {
    // Desbloquear
    updated = current.filter((_, idx) => idx !== existingIndex);
  } else {
    // Bloquear
    const newBlock = {
      id: `BLK-${Date.now()}`,
      tableId,
      date: date || 'all',
      shift,
      reason,
      createdAt: new Date().toISOString(),
    };
    updated = [newBlock, ...current];
  }

  safeSet(KEYS.BLOCKED_TABLES, updated);
  return updated;
}

export function getTableStatusList({ date, time, zone }) {
  const allTables = zone ? masterTables.filter((t) => t.zone === zone) : masterTables;
  const reservations = getReservations().filter((r) => r.status !== 'cancelled');
  const blockedList = getBlockedTables();
  const targetShift = getShiftFromTime(time);

  // Normalizar fecha de búsqueda (ej. '2026-10-30', '30/10/2026', '30 oct')
  const normalize = (d) => String(d || '').toLowerCase().replace(/[^0-9a-z]/g, '');
  const searchKey = normalize(date);

  return allTables.map((table) => {
    // 1. Revisar si está bloqueada por el administrador
    const isBlocked = blockedList.some(
      (b) =>
        b.tableId === table.id &&
        (b.date === 'all' || normalize(b.date) === searchKey || searchKey.includes(normalize(b.date))) &&
        (b.shift === 'all' || b.shift === targetShift)
    );

    if (isBlocked) {
      const blockInfo = blockedList.find((b) => b.tableId === table.id);
      return {
        ...table,
        status: 'blocked',
        isAvailable: false,
        reason: blockInfo?.reason || 'Bloqueada por administración',
      };
    }

    // 2. Revisar si tiene una reserva activa para la misma fecha y turno
    const activeRes = reservations.find((r) => {
      if (r.tableId !== table.id) return false;
      const resDateNorm = normalize(r.date);
      const datesMatch =
        resDateNorm === searchKey ||
        (r.dateKey && searchKey.includes(r.dateKey)) ||
        (searchKey && resDateNorm.includes(searchKey));
      
      const resShift = getShiftFromTime(r.time);
      const shiftsMatch = resShift === targetShift || r.time === time;

      return datesMatch && shiftsMatch;
    });

    if (activeRes) {
      return {
        ...table,
        status: 'reserved',
        isAvailable: false,
        reservation: activeRes,
        reason: `Reservada por ${activeRes.name} (${activeRes.id})`,
      };
    }

    // Mesa libre
    return {
      ...table,
      status: 'available',
      isAvailable: true,
      reservation: null,
      reason: null,
    };
  });
}

// ──────────────────────────────────────────
// Reservas
// ──────────────────────────────────────────
export function getReservations() {
  return safeGet(KEYS.RESERVATIONS, initialReservationsWithTables);
}

export function saveReservation(reservationData) {
  const current = getReservations();

  // Asignación de mesa seleccionada o cálculo de mesa por defecto
  const tableId = reservationData.tableId || null;
  const targetTable = masterTables.find((t) => t.id === tableId);
  const tableName = targetTable ? `${targetTable.zone} (Mesa ${targetTable.id})` : reservationData.tableName || 'Por asignar';

  // Cobro obligatorio de garantía de S/ 50.00 (descontable del consumo)
  const depositAmount = reservationData.deposit || 'S/ 50.00';
  const paymentMethod = reservationData.paymentMethod || 'Yape / Plin';
  const paymentReference = reservationData.paymentReference || `OP-${Math.floor(100000 + Math.random() * 900000)}`;

  const newReservation = {
    id: nextSequentialId(current, 'R'),
    name: reservationData.name,
    email: reservationData.email || '',
    phone: reservationData.phone || '',
    date: reservationData.dateFormatted || reservationData.date,
    dateKey: reservationData.dateKey || (reservationData.date ? reservationData.date.split('-')[2] : 'hoy'),
    time: reservationData.time || '1:30 pm',
    people: parseInt(reservationData.people, 10) || 2,
    zone: reservationData.zone || 'Terraza Frente al Mar',
    tableId: tableId,
    tableName: tableName,
    occasion: reservationData.occasion || 'Almuerzo / Cena regular',
    notes: reservationData.notes || '',
    status: reservationData.status || 'review',
    deposit: depositAmount,
    depositState: reservationData.depositState || 'Garantía Pagada',
    paymentMethod: paymentMethod,
    paymentReference: paymentReference,
    cancellationPolicy: 'Cancelación permitida hasta 2 horas antes con devolución del 100%',
    createdAt: new Date().toISOString(),
  };

  const updated = [newReservation, ...current];
  safeSet(KEYS.RESERVATIONS, updated);
  return newReservation;
}

export function checkCancellationRefundEligibility(reservation) {
  if (!reservation) {
    return { isEligible: false, hoursRemaining: 0, message: 'Reserva no válida' };
  }

  try {
    const now = new Date();
    let targetDate = new Date();

    // Parsear fecha
    if (reservation.date) {
      if (reservation.date.includes('/')) {
        const [d, m, y] = reservation.date.split('/');
        targetDate = new Date(parseInt(y, 10), parseInt(m, 10) - 1, parseInt(d, 10));
      } else if (reservation.date.includes('-')) {
        const [y, m, d] = reservation.date.split('-');
        targetDate = new Date(parseInt(y, 10), parseInt(m, 10) - 1, parseInt(d, 10));
      } else if (reservation.date.toLowerCase().includes('oct')) {
        const dayMatch = reservation.date.match(/\d+/);
        const day = dayMatch ? parseInt(dayMatch[0], 10) : 30;
        targetDate = new Date(2026, 9, day); // Octubre 2026
      }
    }

    // Parsear hora (ej. '1:30 pm', '8:00 pm')
    if (reservation.time) {
      const isPM = reservation.time.toLowerCase().includes('pm');
      const timeClean = reservation.time.toLowerCase().replace(/[^0-9:]/g, '');
      const parts = timeClean.split(':');
      let hours = parseInt(parts[0], 10) || 12;
      const minutes = parseInt(parts[1], 10) || 0;
      if (isPM && hours < 12) hours += 12;
      if (!isPM && hours === 12) hours = 0;
      targetDate.setHours(hours, minutes, 0, 0);
    }

    const diffMs = targetDate.getTime() - now.getTime();
    const hoursRemaining = Math.round((diffMs / (1000 * 60 * 60)) * 10) / 10;

    // Plazo permitido: al menos 2 horas antes
    const isEligible = hoursRemaining >= 2;

    return {
      isEligible,
      hoursRemaining,
      targetDate: targetDate.toLocaleString('es-PE'),
      message: isEligible
        ? `Dentro del plazo permitido: faltan ${hoursRemaining} horas para la reserva. Corresponde devolución del 100% de la garantía (S/ 50.00).`
        : hoursRemaining > 0
        ? `Fuera de plazo permitido: solo restan ${hoursRemaining} horas (el plazo mínimo es de 2 horas). La garantía de S/ 50.00 queda retenida por penalidad.`
        : `La fecha y hora de la reserva ya expiraron. La garantía de S/ 50.00 no es reembolsable.`,
    };
  } catch (err) {
    console.error('Error calculando plazo de cancelación:', err);
    return {
      isEligible: true,
      hoursRemaining: 5,
      message: 'Plazo aplicable según política de 2 horas.',
    };
  }
}

export function processAdminCancellation(id, { reason, refundDecision, notes = '' }) {
  const current = getReservations();
  const updated = current.map((r) => {
    if (r.id === id) {
      const isRefunded = refundDecision === 'reembolsado';
      return {
        ...r,
        status: 'cancelled',
        depositState: isRefunded ? 'Reembolsado (S/ 50)' : 'Retenido x Penalidad',
        cancellationReason: reason || 'Cancelado por administración',
        refundStatus: refundDecision,
        adminNotes: notes,
        cancelledAt: new Date().toISOString(),
      };
    }
    return r;
  });
  safeSet(KEYS.RESERVATIONS, updated);
  return updated;
}

export function reassignReservationTable(id, newTableId) {
  const current = getReservations();
  const targetTable = masterTables.find((t) => t.id === newTableId);
  const newTableName = targetTable ? `${targetTable.zone} (Mesa ${targetTable.id})` : 'Mesa Reasignada';

  const updated = current.map((r) => {
    if (r.id === id) {
      return {
        ...r,
        tableId: newTableId,
        tableName: newTableName,
        zone: targetTable ? targetTable.zone : r.zone,
      };
    }
    return r;
  });
  safeSet(KEYS.RESERVATIONS, updated);
  return updated;
}

export function canCancelWithRefund(reservation) {
  const check = checkCancellationRefundEligibility(reservation);
  return check.isEligible;
}

export function updateReservationStatus(id, newStatus, newDepositState, newTableId) {
  const current = getReservations();
  const updated = current.map((r) => {
    if (r.id === id) {
      let tableName = r.tableName;
      if (newTableId) {
        const table = masterTables.find((t) => t.id === newTableId);
        if (table) tableName = `${table.zone} (Mesa ${table.id})`;
      }
      return {
        ...r,
        status: newStatus !== undefined ? newStatus : r.status,
        depositState: newDepositState !== undefined ? newDepositState : r.depositState,
        tableId: newTableId !== undefined ? newTableId : r.tableId,
        tableName: tableName,
      };
    }
    return r;
  });
  safeSet(KEYS.RESERVATIONS, updated);
  return updated;
}

export function deleteReservation(id) {
  const current = getReservations();
  const updated = current.filter((r) => r.id !== id);
  safeSet(KEYS.RESERVATIONS, updated);
  return updated;
}

// ──────────────────────────────────────────
// Mensajes de Contacto
// ──────────────────────────────────────────
export function getMessages() {
  return safeGet(KEYS.MESSAGES, defaultMessages);
}

export function saveMessage(msgData) {
  const current = getMessages();
  const nextId = nextSequentialId(current, 'C');
  const now = new Date();
  const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const newMessage = {
    id: nextId,
    name: msgData.name || msgData.nombre,
    email: msgData.email,
    phone: msgData.phone || msgData.telefono || '',
    subject: msgData.subject || (msgData.personas ? `Consulta Reserva (${msgData.personas} pers.)` : 'Consulta general'),
    message: msgData.message || msgData.mensaje || '',
    received: `Hoy · ${formattedTime}`,
    receivedLong: `Recibido hoy, ${now.toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' })} · ${formattedTime}`,
    day: 'today',
    status: 'pending',
    read: false,
    createdAt: now.toISOString(),
  };

  const updated = [newMessage, ...current];
  safeSet(KEYS.MESSAGES, updated);
  return newMessage;
}

export function toggleMessageAttended(id) {
  const current = getMessages();
  const updated = current.map((m) => {
    if (m.id === id) {
      const nextStatus = m.status === 'attended' ? 'pending' : 'attended';
      return { ...m, status: nextStatus };
    }
    return m;
  });
  safeSet(KEYS.MESSAGES, updated);
  return updated;
}

export function markMessageRead(id, isRead = true) {
  const current = getMessages();
  const updated = current.map((m) => (m.id === id ? { ...m, read: isRead } : m));
  safeSet(KEYS.MESSAGES, updated);
  return updated;
}

export function deleteMessage(id) {
  const current = getMessages();
  const updated = current.filter((m) => m.id !== id);
  safeSet(KEYS.MESSAGES, updated);
  return updated;
}

// ──────────────────────────────────────────
// Postulaciones Laborales (Trabaja con nosotros)
// ──────────────────────────────────────────
export function getJobApplications() {
  return safeGet(KEYS.APPLICATIONS, [defaultJobApp]);
}

export function saveJobApplication(appData) {
  const current = getJobApplications();
  const newApp = {
    name: appData.name,
    nationality: `${appData.nationality || 'Perú'} · ${appData.position || 'Atención / Cocina'}`,
    document: `${appData.docType || 'DNI'} · ${appData.document || '••••••'}`,
    message: appData.message || 'Interesado en incorporarse al equipo de El Salto del Fraile.',
    contact: `${appData.phone || ''} · ${appData.email || ''}`,
    consent: 'Política de Privacidad aceptada',
    createdAt: new Date().toISOString(),
  };
  const updated = [newApp, ...current];
  safeSet(KEYS.APPLICATIONS, updated);
  return newApp;
}

// ──────────────────────────────────────────
// Suscriptores al Boletín (Newsletter)
// ──────────────────────────────────────────
export function getSubscribers() {
  return safeGet(KEYS.SUBSCRIBERS, [defaultNewsletter]);
}

export function saveSubscriber(subData) {
  const current = getSubscribers();
  const newSub = {
    name: subData.name || 'Invitado',
    email: subData.email,
    date: new Date().toLocaleDateString('es-PE'),
  };
  const updated = [newSub, ...current];
  safeSet(KEYS.SUBSCRIBERS, updated);
  return newSub;
}

// ──────────────────────────────────────────
// Menú Gastronómico
// ──────────────────────────────────────────
export function getMenuItems() {
  return safeGet(KEYS.MENU, initialMenuData);
}

export function saveMenuItem(item) {
  const current = getMenuItems();
  const existingIdx = current.findIndex((i) => i.id === item.id);
  let updated;
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = { ...updated[existingIdx], ...item };
  } else {
    updated = [item, ...current];
  }
  safeSet(KEYS.MENU, updated);
  return updated;
}

// ──────────────────────────────────────────
// Exportación a CSV
// ──────────────────────────────────────────
export function exportToCSV(filename, rows) {
  if (!rows || !rows.length) {
    alert('No hay registros para exportar');
    return;
  }
  const headers = Object.keys(rows[0]);
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((header) => {
          const val = row[header] !== undefined && row[header] !== null ? String(row[header]) : '';
          return `"${val.replace(/"/g, '""')}"`;
        })
        .join(',')
    ),
  ].join('\r\n');

  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

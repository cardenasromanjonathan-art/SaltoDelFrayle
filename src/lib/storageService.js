// src/lib/storageService.js
// Capa de datos del frontend: consume la API REST (server/index.js) con fetch.
// Los datos se guardan en una caché en memoria para que los componentes los lean
// de forma síncrona; cada escritura llama a la API y luego recarga la caché.

import { useEffect, useState } from 'react';
import { getShiftFromTime } from './restaurantData';
import { getAdminToken, endAdminSession } from './adminAuth';

export { masterTables, initialMenuData, getShiftFromTime } from './restaurantData';

const cache = {
  tables: [],
  reservations: [],
  blocked: [],
  menu: [],
  messages: [],
  applications: [],
  subscribers: [],
};

async function api(path, { method = 'GET', body } = {}) {
  const token = getAdminToken();
  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  if (res.status === 401 && token) endAdminSession();
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || `Error ${res.status} al conectar con el servidor`);
  return data;
}

// Carga todos los datos desde la API. Lo privado solo se pide con sesión de administrador.
export async function loadAll() {
  const isAdmin = Boolean(getAdminToken());
  const [tables, reservations, blocked, menu, messages, applications, subscribers] = await Promise.all([
    api('/mesas'),
    api('/reservas'),
    api('/bloqueos'),
    api('/platos'),
    isAdmin ? api('/mensajes') : [],
    isAdmin ? api('/postulaciones') : [],
    isAdmin ? api('/suscriptores') : [],
  ]);
  Object.assign(cache, { tables, reservations, blocked, menu, messages, applications, subscribers });
  window.dispatchEvent(new CustomEvent('app_storage_updated'));
}

// Escritura: llama a la API, recarga la caché y devuelve la respuesta (o null si falló).
async function mutate(path, method, body) {
  try {
    const data = await api(path, { method, body });
    await loadAll();
    return data ?? true;
  } catch (err) {
    alert(err.message);
    return null;
  }
}

// Hook: devuelve un número que cambia cada vez que llegan datos nuevos de la API.
export function useStorageVersion() {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const onUpdate = () => setVersion((v) => v + 1);
    window.addEventListener('app_storage_updated', onUpdate);
    return () => window.removeEventListener('app_storage_updated', onUpdate);
  }, []);
  return version;
}

// ──────────────────────────────────────────
// Mesas y Control de Disponibilidad
// ──────────────────────────────────────────
export function getTables() {
  return cache.tables;
}

export function getBlockedTables() {
  return cache.blocked;
}

export function toggleBlockTable({ tableId, date, shift = 'all', reason }) {
  return mutate('/bloqueos/toggle', 'POST', { tableId, date, shift, reason });
}

export function getTableStatusList({ date, time, zone }) {
  const allTables = zone ? cache.tables.filter((t) => t.zone === zone) : cache.tables;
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
  return cache.reservations;
}

export function saveReservation(reservationData) {
  return mutate('/reservas', 'POST', reservationData);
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
  const isRefunded = refundDecision === 'reembolsado';
  return mutate(`/reservas/${id}`, 'PATCH', {
    status: 'cancelled',
    depositState: isRefunded ? 'Reembolsado (S/ 50)' : 'Retenido x Penalidad',
    cancellationReason: reason || 'Cancelado por administración',
    refundStatus: refundDecision,
    adminNotes: notes,
    cancelledAt: new Date().toISOString(),
  });
}

export function reassignReservationTable(id, newTableId) {
  return mutate(`/reservas/${id}`, 'PATCH', { tableId: newTableId });
}

export function canCancelWithRefund(reservation) {
  return checkCancellationRefundEligibility(reservation).isEligible;
}

export function updateReservationStatus(id, newStatus, newDepositState, newTableId) {
  return mutate(`/reservas/${id}`, 'PATCH', {
    ...(newStatus !== undefined && { status: newStatus }),
    ...(newDepositState !== undefined && { depositState: newDepositState }),
    ...(newTableId !== undefined && { tableId: newTableId }),
  });
}

export function deleteReservation(id) {
  return mutate(`/reservas/${id}`, 'DELETE');
}

// ──────────────────────────────────────────
// Mensajes de Contacto
// ──────────────────────────────────────────
export function getMessages() {
  return cache.messages;
}

export function saveMessage(msgData) {
  return mutate('/mensajes', 'POST', msgData);
}

export function toggleMessageAttended(id) {
  const msg = cache.messages.find((m) => m.id === id);
  return mutate(`/mensajes/${id}`, 'PATCH', { status: msg?.status === 'attended' ? 'pending' : 'attended' });
}

export function markMessageRead(id, isRead = true) {
  return mutate(`/mensajes/${id}`, 'PATCH', { read: isRead });
}

export function deleteMessage(id) {
  return mutate(`/mensajes/${id}`, 'DELETE');
}

// ──────────────────────────────────────────
// Postulaciones, Boletín y Menú
// ──────────────────────────────────────────
export function getJobApplications() {
  return cache.applications;
}

export function saveJobApplication(appData) {
  return mutate('/postulaciones', 'POST', appData);
}

export function getSubscribers() {
  return cache.subscribers;
}

export function saveSubscriber(subData) {
  return mutate('/suscriptores', 'POST', subData);
}

export function getMenuItems() {
  return cache.menu;
}

// Rutas de las imágenes disponibles en public/img (lista vacía si falla).
export function getImageList() {
  return api('/imagenes').catch(() => []);
}

// Sube un archivo de imagen y devuelve su ruta (ej. /api/uploads/123-ceviche.jpg). Lanza error si falla.
export async function uploadImage(file) {
  const token = getAdminToken();
  const res = await fetch(`/api/imagenes?name=${encodeURIComponent(file.name)}`, {
    method: 'POST',
    headers: { 'Content-Type': file.type, ...(token && { Authorization: `Bearer ${token}` }) },
    body: file,
  });
  if (res.status === 401 && token) endAdminSession();
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || `Error ${res.status} al subir la imagen`);
  return data.path;
}

export function createMenuItem(data) {
  return mutate('/platos', 'POST', data);
}

export function updateMenuItem(id, data) {
  return mutate(`/platos/${id}`, 'PATCH', data);
}

export function deleteMenuItem(id) {
  return mutate(`/platos/${id}`, 'DELETE');
}

export function createTable(data) {
  return mutate('/mesas', 'POST', data);
}

export function updateTable(id, data) {
  return mutate(`/mesas/${id}`, 'PATCH', data);
}

export function deleteTable(id) {
  return mutate(`/mesas/${id}`, 'DELETE');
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

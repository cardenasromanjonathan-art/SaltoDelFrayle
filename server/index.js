// API REST de El Salto del Fraile — Express + MySQL.
// 1) docker compose up -d   (MySQL + phpMyAdmin)
// 2) npm run api            →  http://localhost:4000/api
import express from 'express';
import mysql from 'mysql2/promise';
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { masterTables, initialMenuData, getShiftFromTime } from '../src/lib/restaurantData.js';
import {
  reservationRequests,
  contactMessages,
  jobApplication,
  newsletterSubscriber,
} from '../src/Components/AdminSampleData.js';

const PORT = process.env.PORT || 4000;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@admin.com.pe';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin 123';

// ──────────────────────────────────────────
// Base de datos (MySQL)
// ──────────────────────────────────────────
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'salto_del_fraile',
  charset: 'utf8mb4',
  decimalNumbers: true, // DECIMAL como número (precio de los platos)
  multipleStatements: true, // solo para ejecutar schema.sql al arrancar
});

const all = async (sql, ...params) => (await pool.query(sql, params))[0];
const get = async (sql, ...params) => (await all(sql, ...params))[0];
const isEmpty = async (table) => (await get(`SELECT COUNT(*) AS n FROM ${table}`)).n === 0;

// Nombres de tabla y columna salen siempre del código, nunca de la petición.
async function insert(table, row) {
  const cols = Object.keys(row);
  await pool.query(
    `INSERT INTO ${table} (${cols.map((c) => `\`${c}\``).join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`,
    cols.map((c) => row[c] ?? null)
  );
}

async function update(table, id, fields) {
  const cols = Object.keys(fields);
  if (!cols.length) return;
  await pool.query(
    `UPDATE ${table} SET ${cols.map((c) => `\`${c}\` = ?`).join(', ')} WHERE id = ?`,
    [...cols.map((c) => fields[c] ?? null), id]
  );
}

// Siguiente ID correlativo (ej. R-027) a partir del número más alto existente.
async function nextId(table, prefix, digits = 3) {
  const row = await get(
    `SELECT MAX(CAST(SUBSTRING(id, ${prefix.length + 2}) AS UNSIGNED)) AS max FROM ${table} WHERE id LIKE ?`,
    `${prefix}-%`
  );
  return `${prefix}-${String((row.max || 0) + 1).padStart(digits, '0')}`;
}

const tableLabel = (t) => `${t.zone} (Mesa ${t.id})`;
// La columna se llama "leido" porque READ es palabra reservada en MySQL; el frontend sigue usando "read".
const toMessage = ({ leido, ...m }) => ({ ...m, read: Boolean(leido) });

async function setupDatabase() {
  await pool.query(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));

  // Datos iniciales (solo si la tabla está vacía)
  if (await isEmpty('mesas')) for (const t of masterTables) await insert('mesas', t);
  if (await isEmpty('platos')) {
    for (const p of initialMenuData) {
      await insert('platos', { ...p, tags: JSON.stringify(p.tags || []), allergens: JSON.stringify(p.allergens || []) });
    }
  }
  if (await isEmpty('reservas')) {
    const seedTables = ['T-06', 'S-06', 'T-05', 'S-05'];
    for (const [i, r] of reservationRequests.entries()) {
      const t = masterTables.find((m) => m.id === seedTables[i % seedTables.length]);
      await insert('reservas', { ...r, tableId: t.id, tableName: tableLabel(t), zone: t.zone, createdAt: new Date().toISOString() });
    }
  }
  if (await isEmpty('mensajes')) {
    for (const { read, ...m } of contactMessages) await insert('mensajes', { ...m, leido: Boolean(read) });
  }
  if (await isEmpty('postulaciones')) await insert('postulaciones', jobApplication);
  if (await isEmpty('suscriptores')) await insert('suscriptores', newsletterSubscriber);
}

// ──────────────────────────────────────────
// Validación y autenticación
// ──────────────────────────────────────────
const str = (v, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function badRequest(res, message) {
  res.status(400).json({ error: message });
}

// shortcut: sesiones en memoria, se pierden al reiniciar la API; usar JWT o una tabla de sesiones al desplegar.
const sessions = new Set();
const tokenOf = (req) => (req.get('authorization') || '').replace(/^Bearer /, '');
const isAdmin = (req) => sessions.has(tokenOf(req));

function requireAdmin(req, res, next) {
  if (isAdmin(req)) return next();
  res.status(401).json({ error: 'Sesión de administrador no válida. Vuelve a iniciar sesión.' });
}

// ──────────────────────────────────────────
// Rutas
// ──────────────────────────────────────────
const app = express();
app.use(express.json({ limit: '50kb' }));
const api = express.Router();
app.use('/api', api);

api.post('/login', (req, res) => {
  const email = str(req.body?.email).toLowerCase();
  if (email !== ADMIN_EMAIL || req.body?.password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'El correo o la contraseña no son correctos.' });
  }
  const token = randomUUID();
  sessions.add(token);
  res.json({ token });
});

api.post('/logout', (req, res) => {
  sessions.delete(tokenOf(req));
  res.status(204).end();
});

// Mesas y platos (públicos)
api.get('/mesas', async (req, res) => res.json(await all('SELECT * FROM mesas ORDER BY id')));

// tags y allergens son columnas JSON: mysql2 ya las devuelve como arreglos.
api.get('/platos', async (req, res) => res.json(await all('SELECT * FROM platos')));

// Imágenes de los platos: las de public/img (vienen con el sitio) y las que sube el administrador
// a server/uploads (fuera de public/ para que también funcionen en el sitio publicado).
const UPLOADS = new URL('./uploads/', import.meta.url);
mkdirSync(UPLOADS, { recursive: true });
const IMAGE_EXT = /\.(svg|png|jpe?g|webp|avif)$/i;
// Sin SVG: puede llevar scripts. Se revisan los primeros bytes para no fiarse solo del Content-Type.
const UPLOAD_TYPES = {
  'image/jpeg': { ext: 'jpg', ok: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  'image/png': { ext: 'png', ok: (b) => b.subarray(0, 4).toString('hex') === '89504e47' },
  'image/webp': { ext: 'webp', ok: (b) => b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP' },
};

api.use('/uploads', express.static(fileURLToPath(UPLOADS), { setHeaders: (res) => res.set('X-Content-Type-Options', 'nosniff') }));

api.get('/imagenes', requireAdmin, (req, res) => {
  const uploaded = readdirSync(UPLOADS).filter((f) => IMAGE_EXT.test(f)).sort().reverse(); // las más nuevas primero
  const bundled = readdirSync(new URL('../public/img/', import.meta.url)).filter((f) => IMAGE_EXT.test(f));
  res.json([...uploaded.map((f) => `/api/uploads/${f}`), ...bundled.map((f) => `/img/${f}`)]);
});

api.post('/imagenes', requireAdmin, express.raw({ type: Object.keys(UPLOAD_TYPES), limit: '5mb' }), (req, res) => {
  const type = UPLOAD_TYPES[(req.get('content-type') || '').split(';')[0]];
  if (!type || !Buffer.isBuffer(req.body) || !type.ok(req.body)) return badRequest(res, 'Solo se aceptan imágenes JPG, PNG o WEBP.');
  const base =
    str(req.query.name, 80)
      .replace(/\.[^.]*$/, '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'imagen';
  // El sello de tiempo hace el nombre único; 'wx' falla en vez de reemplazar si aun así existiera.
  const name = `${Date.now()}-${base}.${type.ext}`;
  writeFileSync(new URL(name, UPLOADS), req.body, { flag: 'wx' });
  res.status(201).json({ path: `/api/uploads/${name}` });
});

// CRUD de platos y mesas (solo administrador). El formulario envía siempre el registro completo.
const MENU_CATEGORIES = ['ceviches', 'marinos', 'criollos', 'cocteles', 'postres'];
const list = (v) => (Array.isArray(v) ? v : str(v, 500).split(',')).map((s) => str(s, 40)).filter(Boolean).slice(0, 10);

function dishFields(b = {}) {
  const price = Number(b.price);
  const spicyLevel = Number(b.spicyLevel) || 0;
  if (!str(b.name, 120)) return 'El nombre del plato es obligatorio.';
  if (!MENU_CATEGORIES.includes(b.category)) return 'La categoría no es válida.';
  if (!(price > 0 && price < 100000)) return 'El precio debe ser mayor que 0.';
  if (!Number.isInteger(spicyLevel) || spicyLevel < 0 || spicyLevel > 3) return 'El picante va de 0 a 3.';
  return {
    name: str(b.name, 120),
    category: b.category,
    price: Math.round(price * 100) / 100,
    description: str(b.description, 2000),
    tags: JSON.stringify(list(b.tags)),
    allergens: JSON.stringify(list(b.allergens)),
    spicyLevel,
    image: str(b.image, 200),
    history: str(b.history, 2000),
  };
}

api.post('/platos', requireAdmin, async (req, res) => {
  const fields = dishFields(req.body);
  if (typeof fields === 'string') return badRequest(res, fields);
  const id = await nextId('platos', 'PL');
  await insert('platos', { id, ...fields });
  res.status(201).json(await get('SELECT * FROM platos WHERE id = ?', id));
});

api.patch('/platos/:id', requireAdmin, async (req, res) => {
  if (!(await get('SELECT id FROM platos WHERE id = ?', req.params.id))) return res.status(404).json({ error: 'Plato no encontrado.' });
  const fields = dishFields(req.body);
  if (typeof fields === 'string') return badRequest(res, fields);
  await update('platos', req.params.id, fields);
  res.json(await get('SELECT * FROM platos WHERE id = ?', req.params.id));
});

api.delete('/platos/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM platos WHERE id = ?', [req.params.id]);
  res.status(204).end();
});

function tableFields(b = {}) {
  const capacity = Number(b.capacity);
  if (!str(b.zone, 60)) return 'La zona es obligatoria.';
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 50) return 'La capacidad debe ser un número entre 1 y 50.';
  return { number: str(b.number, 5), zone: str(b.zone, 60), capacity, view: str(b.view, 120), icon: str(b.icon, 10) };
}

// Prefijo del código de mesa para una zona nueva: sus iniciales (T, TE, TER…) o la inicial + otra letra si ya están usadas.
function freePrefix(zone, used) {
  const letters = zone.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase() || 'M';
  const candidates = [letters[0], letters.slice(0, 2), letters.slice(0, 3), ...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => letters[0] + c)];
  return candidates.find((p) => !used.includes(p)) || `${letters[0]}ZZ`;
}

// El código (T-07), el número y el ícono se calculan solos: el administrador solo elige zona y capacidad.
api.post('/mesas', requireAdmin, async (req, res) => {
  const fields = tableFields(req.body);
  if (typeof fields === 'string') return badRequest(res, fields);
  const sameZone = await get('SELECT id, icon FROM mesas WHERE zone = ? ORDER BY id LIMIT 1', fields.zone);
  const used = (await all("SELECT DISTINCT SUBSTRING_INDEX(id, '-', 1) AS p FROM mesas")).map((r) => r.p);
  const prefix = sameZone ? sameZone.id.split('-')[0] : freePrefix(fields.zone, used);
  const id = await nextId('mesas', prefix, 2);
  await insert('mesas', { id, ...fields, number: id.split('-')[1], icon: fields.icon || sameZone?.icon || '🍽️' });
  res.status(201).json(await get('SELECT * FROM mesas WHERE id = ?', id));
});

api.patch('/mesas/:id', requireAdmin, async (req, res) => {
  if (!(await get('SELECT id FROM mesas WHERE id = ?', req.params.id))) return res.status(404).json({ error: 'Mesa no encontrada.' });
  const fields = tableFields(req.body);
  if (typeof fields === 'string') return badRequest(res, fields);
  await update('mesas', req.params.id, fields);
  // Las reservas guardan una copia del nombre y la zona de la mesa: se actualiza para que no quede desfasada.
  const table = { id: req.params.id, ...fields };
  await pool.query('UPDATE reservas SET tableName = ?, zone = ? WHERE tableId = ?', [tableLabel(table), table.zone, table.id]);
  res.json(await get('SELECT * FROM mesas WHERE id = ?', req.params.id));
});

api.delete('/mesas/:id', requireAdmin, async (req, res) => {
  const { n } = await get('SELECT COUNT(*) AS n FROM reservas WHERE tableId = ?', req.params.id);
  if (n > 0) return res.status(409).json({ error: `Esta mesa tiene ${n} reserva(s). Reasígnalas a otra mesa antes de eliminarla.` });
  await pool.query('DELETE FROM bloqueos WHERE tableId = ?', [req.params.id]);
  await pool.query('DELETE FROM mesas WHERE id = ?', [req.params.id]);
  res.status(204).end();
});

// Reservas
api.get('/reservas', async (req, res) => {
  // El público solo necesita saber qué mesas están ocupadas, no los datos de los clientes.
  const cols = isAdmin(req) ? '*' : 'id, tableId, `date`, dateKey, `time`, status';
  res.json(await all(`SELECT ${cols} FROM reservas ORDER BY createdAt DESC`));
});

api.post('/reservas', async (req, res) => {
  const b = req.body || {};
  const name = str(b.name, 120);
  const email = str(b.email, 120);
  const phone = str(b.phone, 30);
  const date = str(b.dateFormatted || b.date, 20);
  const time = str(b.time, 20) || '1:30 pm';
  const people = parseInt(b.people, 10);
  const table = await get('SELECT * FROM mesas WHERE id = ?', str(b.tableId, 10));

  if (!name) return badRequest(res, 'El nombre es obligatorio.');
  if (email && !isEmail(email)) return badRequest(res, 'El correo no es válido.');
  if (!date) return badRequest(res, 'La fecha es obligatoria.');
  if (!(people >= 1 && people <= 50)) return badRequest(res, 'Número de personas no válido.');
  if (!table) return badRequest(res, 'La mesa seleccionada no existe.');

  const shift = getShiftFromTime(time);
  const sameDay = await all(
    "SELECT `time` FROM reservas WHERE tableId = ? AND `date` = ? AND status != 'cancelled'",
    table.id,
    date
  );
  if (sameDay.some((r) => getShiftFromTime(r.time) === shift)) {
    return res.status(409).json({ error: 'Esa mesa ya fue reservada para ese turno. Elige otra.' });
  }

  const reservation = {
    id: await nextId('reservas', 'R'),
    name,
    email,
    phone,
    date,
    dateKey: str(b.dateKey, 10),
    time,
    people,
    zone: table.zone,
    tableId: table.id,
    tableName: tableLabel(table),
    occasion: str(b.occasion, 120) || 'Almuerzo / Cena regular',
    notes: str(b.notes, 1000),
    status: 'review',
    deposit: 'S/ 50.00',
    depositState: str(b.depositState, 60) || 'Garantía Pagada',
    paymentMethod: str(b.paymentMethod, 60) || 'Yape / Plin',
    paymentReference: str(b.paymentReference, 60) || `OP-${Math.floor(100000 + Math.random() * 900000)}`,
    cancellationPolicy: 'Cancelación permitida hasta 2 horas antes con devolución del 100%',
    createdAt: new Date().toISOString(),
  };
  await insert('reservas', reservation);
  res.status(201).json(reservation);
});

api.patch('/reservas/:id', requireAdmin, async (req, res) => {
  const current = await get('SELECT * FROM reservas WHERE id = ?', req.params.id);
  if (!current) return res.status(404).json({ error: 'Reserva no encontrada.' });

  const allowed = ['status', 'depositState', 'cancellationReason', 'refundStatus', 'adminNotes', 'cancelledAt'];
  const fields = Object.fromEntries(allowed.filter((k) => k in req.body).map((k) => [k, str(req.body[k], 1000)]));
  if (req.body.tableId) {
    const table = await get('SELECT * FROM mesas WHERE id = ?', str(req.body.tableId, 10));
    if (!table) return badRequest(res, 'La mesa seleccionada no existe.');
    Object.assign(fields, { tableId: table.id, tableName: tableLabel(table), zone: table.zone });
  }
  await update('reservas', current.id, fields);
  res.json(await get('SELECT * FROM reservas WHERE id = ?', current.id));
});

api.delete('/reservas/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM reservas WHERE id = ?', [req.params.id]);
  res.status(204).end();
});

// Bloqueos de mesas
api.get('/bloqueos', async (req, res) => res.json(await all('SELECT * FROM bloqueos ORDER BY createdAt DESC')));

api.post('/bloqueos/toggle', requireAdmin, async (req, res) => {
  const tableId = str(req.body?.tableId, 10);
  const date = str(req.body?.date, 20) || 'all';
  const shift = str(req.body?.shift, 20) || 'all';
  if (!(await get('SELECT id FROM mesas WHERE id = ?', tableId))) return badRequest(res, 'La mesa no existe.');

  const existing = await get(
    "SELECT id FROM bloqueos WHERE tableId = ? AND (`date` = ? OR `date` = 'all') AND (shift = ? OR shift = 'all')",
    tableId,
    date,
    shift
  );
  if (existing) {
    await pool.query('DELETE FROM bloqueos WHERE id = ?', [existing.id]);
    return res.json({ blocked: false });
  }
  await insert('bloqueos', {
    id: `BLK-${Date.now()}`,
    tableId,
    date,
    shift,
    reason: str(req.body?.reason, 200) || 'Mantenimiento / Uso Interno',
    createdAt: new Date().toISOString(),
  });
  res.status(201).json({ blocked: true });
});

// Mensajes de contacto
api.get('/mensajes', requireAdmin, async (req, res) => {
  res.json((await all('SELECT * FROM mensajes ORDER BY createdAt DESC, id DESC')).map(toMessage));
});

api.post('/mensajes', async (req, res) => {
  const b = req.body || {};
  const name = str(b.name, 120);
  const email = str(b.email, 120);
  if (!name) return badRequest(res, 'El nombre es obligatorio.');
  if (!isEmail(email)) return badRequest(res, 'El correo no es válido.');

  const now = new Date();
  const time = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  const message = {
    id: await nextId('mensajes', 'C'),
    name,
    email,
    phone: str(b.phone, 30),
    subject: str(b.subject, 200) || 'Consulta general',
    message: str(b.message, 3000),
    received: `Hoy · ${time}`,
    receivedLong: `Recibido el ${now.toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' })} · ${time}`,
    day: 'today',
    status: 'pending',
    leido: false,
    createdAt: now.toISOString(),
  };
  await insert('mensajes', message);
  res.status(201).json(toMessage(message));
});

api.patch('/mensajes/:id', requireAdmin, async (req, res) => {
  const fields = {};
  if ('read' in req.body) fields.leido = Boolean(req.body.read);
  if (['pending', 'attended'].includes(req.body.status)) fields.status = req.body.status;
  await update('mensajes', req.params.id, fields);
  res.status(204).end();
});

api.delete('/mensajes/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM mensajes WHERE id = ?', [req.params.id]);
  res.status(204).end();
});

// Postulaciones laborales
api.get('/postulaciones', requireAdmin, async (req, res) => {
  res.json(await all('SELECT * FROM postulaciones ORDER BY id DESC'));
});

api.post('/postulaciones', async (req, res) => {
  const b = req.body || {};
  const name = str(b.name, 120);
  const email = str(b.email, 120);
  if (!name) return badRequest(res, 'El nombre es obligatorio.');
  if (!isEmail(email)) return badRequest(res, 'El correo no es válido.');

  await insert('postulaciones', {
    name,
    nationality: `${str(b.nationality, 60) || 'Perú'} · ${str(b.position, 80) || 'Atención / Cocina'}`,
    document: `${str(b.docType, 20) || 'DNI'} · ${str(b.document, 20) || '••••••'}`,
    message: str(b.message, 3000) || 'Interesado en incorporarse al equipo de El Salto del Fraile.',
    contact: `${str(b.phone, 30)} · ${email}`,
    consent: 'Política de Privacidad aceptada',
    createdAt: new Date().toISOString(),
  });
  res.status(201).json({ ok: true });
});

// Suscriptores del boletín
api.get('/suscriptores', requireAdmin, async (req, res) => {
  res.json(await all('SELECT * FROM suscriptores ORDER BY id DESC'));
});

api.post('/suscriptores', async (req, res) => {
  const email = str(req.body?.email, 120).toLowerCase();
  if (!isEmail(email)) return badRequest(res, 'El correo no es válido.');
  if (await get('SELECT id FROM suscriptores WHERE email = ?', email)) return res.status(200).json({ ok: true });
  await insert('suscriptores', { name: str(req.body?.name, 120) || 'Invitado', email, date: new Date().toLocaleDateString('es-PE') });
  res.status(201).json({ ok: true });
});

api.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada.' }));
app.use((err, req, res, next) => {
  console.error(err);
  const messages = { 400: 'Petición no válida.', 413: 'El archivo es demasiado grande (máximo 5 MB para imágenes).' };
  res.status(err.status || 500).json({ error: messages[err.status] || 'Error interno del servidor.' });
});

try {
  await setupDatabase();
  app.listen(PORT, () => console.log(`API lista en http://localhost:${PORT}/api (MySQL: ${process.env.DB_NAME || 'salto_del_fraile'})`));
} catch (err) {
  console.error('No se pudo conectar a MySQL. ¿Ejecutaste "docker compose up -d" y existe el archivo .env?');
  console.error(err.message);
  process.exit(1);
}

export const reservationRequests = [
  { id: 'R-026', name: 'Marina Ejemplo', date: '30 oct', dateKey: '30', time: '1:30 pm', people: 12, status: 'review', deposit: 'S/ 300.00', depositState: 'Por confirmar' },
  { id: 'R-025', name: 'Diego Ejemplo', date: '30 oct', dateKey: '30', time: '8:00 pm', people: 15, status: 'review', deposit: 'S/ 375.00', depositState: 'Por confirmar' },
  { id: 'R-024', name: 'Lucía Ejemplo', date: '31 oct', dateKey: '31', time: '2:00 pm', people: 11, status: 'review', deposit: 'S/ 275.00', depositState: 'Por confirmar' },
  { id: 'R-023', name: 'Tomás Ejemplo', date: '31 oct', dateKey: '31', time: '7:30 pm', people: 16, status: 'deposit', deposit: 'S/ 400.00', depositState: 'Pendiente' },
]

export const recentActivity = [
  { time: '10:15', title: 'Nueva solicitud R-026', detail: 'Marina Ejemplo · 12 personas' },
  { time: '09:40', title: 'Borrador de Inicio guardado', detail: 'Administrador · Sin publicar' },
  { time: '09:20', title: 'Nuevo mensaje de contacto', detail: 'Consulta sobre horarios' },
  { time: 'Ayer', title: 'Depósito registrado · R-022', detail: 'S/300 recibido · Reserva confirmada' },
]

export const siteContents = [
  { id: 'inicio', title: 'Inicio', location: '/', type: 'Página principal', status: 'published-draft', icon: 'page' },
  { id: 'nosotros', title: 'Nosotros / Acerca de', location: '/nosotros', type: 'Página', status: 'published', icon: 'page' },
  { id: 'testimonios', title: 'Testimonios', location: 'Inicio · Nosotros', type: 'Sección', status: 'published', icon: 'page' },
  { id: 'carta', title: 'Carta PDF', location: '/#carta · archivo no disponible', type: 'Documento', status: 'published', icon: 'document' },
  { id: 'promociones', title: 'Promociones, paquetes y eventos', location: '/servicios#eventos', type: 'Colección', status: 'draft', icon: 'page' },
  { id: 'galeria', title: 'Galería · imágenes y videos', location: '/#galeria', type: 'Multimedia', status: 'published-draft', icon: 'media' },
  { id: 'leyenda', title: 'Leyenda', location: '/#leyenda', type: 'Página', status: 'published', icon: 'page' },
  { id: 'contacto', title: 'Contacto, ubicación y horarios', location: '/contacto · /#como-llegar', type: 'Página', status: 'published', icon: 'page' },
  { id: 'reservaciones', title: 'Reservaciones / políticas', location: '/contacto', type: 'Página y formulario', status: 'published', icon: 'page' },
  { id: 'trabajo', title: 'Trabaje con nosotros', location: '/trabaja-con-nosotros', type: 'Página y formulario', status: 'published', icon: 'page' },
  { id: 'privacidad', title: 'Privacidad', location: '/privacidad', type: 'Página legal', status: 'published', icon: 'page' },
  { id: 'datos-contacto', title: 'Datos de contacto y redes', location: '/contacto · Teléfonos · Correos · Redes sociales', type: 'Ajustes globales', status: 'published', icon: 'page' },
]

export const pageSections = [
  'Hero / bienvenida',
  'Nosotros',
  'Carta',
  'Experiencias',
  'Promociones',
  'Leyenda',
  'Galería',
  'Ubicación',
  'Testimonios',
  'Suscripción',
]

export const heroDraftDefaults = {
  eyebrow: 'LA HERRADURA · LIMA, PERÚ',
  title: 'El mar a tus pies. Una historia a tu mesa.',
  subtitle:
    'Cocina nacional e internacional, una vista que invita a quedarse y una leyenda que nos reúne.',
  primaryLabel: 'Explorar la carta',
  primaryTarget: 'Carta oficial · PDF',
  secondaryLabel: 'Planear mi visita',
  secondaryTarget: '#ubicacion',
  imageCaption: 'Restaurante frente al Pacífico',
  imageAlt: 'El Salto del Fraile frente al mar, al atardecer',
}

export const contactMessages = [
  {
    id: 'C-014',
    name: 'Ana Ejemplo',
    email: 'ana@example.com',
    subject: 'Consulta sobre horarios',
    received: 'Hoy · 09:20',
    receivedLong: 'Recibido hoy, 27 oct 2026 · 09:20 am',
    day: 'today',
    status: 'pending',
    read: true,
    message:
      'Hola, quisiera saber hasta qué hora atienden los viernes y si podemos ir directamente. Somos 8 personas. Muchas gracias.',
  },
  {
    id: 'C-013',
    name: 'Bruno Ejemplo',
    email: 'bruno@example.com',
    subject: 'Acceso al restaurante',
    received: 'Hoy · 08:45',
    receivedLong: 'Recibido hoy, 27 oct 2026 · 08:45 am',
    day: 'today',
    status: 'pending',
    read: false,
    message:
      'Buenos días, ¿cuentan con estacionamiento o acceso para personas con movilidad reducida? Gracias.',
  },
  {
    id: 'C-012',
    name: 'Carla Ejemplo',
    email: 'carla@example.com',
    subject: 'Información de eventos',
    received: 'Ayer · 17:10',
    receivedLong: 'Recibido ayer, 26 oct 2026 · 05:10 pm',
    day: 'yesterday',
    status: 'pending',
    read: false,
    message:
      'Me gustaría recibir información sobre paquetes para un cumpleaños en noviembre. ¿Tienen opciones con menú cerrado?',
  },
  {
    id: 'C-011',
    name: 'Elena Ejemplo',
    email: 'elena@example.com',
    subject: 'Agradecimiento',
    received: 'Ayer · 12:30',
    receivedLong: 'Recibido ayer, 26 oct 2026 · 12:30 pm',
    day: 'yesterday',
    status: 'attended',
    read: true,
    message: 'Solo quería agradecer la atención del domingo. La vista y el servicio fueron excelentes.',
  },
]

export const jobApplication = {
  name: 'Alex Ejemplo',
  nationality: 'Perú · Ayudante de Cocina',
  document: 'DNI · ••••••16',
  message: 'Me interesa formar parte del equipo de cocina y compartir mi experiencia.',
  contact: '+51 9•• ••• •16 · alex@example.com',
  consent: 'Política de Privacidad aceptada',
}

export const newsletterSubscriber = {
  name: 'Sofía Ejemplo',
  email: 'sofia@example.com',
}

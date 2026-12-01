import { useState, useMemo } from 'react'
import {
  Download,
  CheckCircle,
  Clock,
  XCircle,
  Trash2,
  LayoutGrid,
  List,
  Lock,
  Unlock,
  MessageCircle,
  Phone,
  Mail,
  User,
  ShieldCheck,
  AlertTriangle,
  X,
  Edit3,
} from 'lucide-react'
import {
  exportToCSV,
  updateReservationStatus,
  deleteReservation,
  getTableStatusList,
  toggleBlockTable,
  checkCancellationRefundEligibility,
  processAdminCancellation,
  reassignReservationTable,
  useStorageVersion,
} from '../lib/storageService'
import { todayLocalISO } from '../lib/utils'

const statusOptions = [
  { value: 'all', label: 'Estado: todos' },
  { value: 'review', label: 'Por revisar' },
  { value: 'confirmed', label: 'Confirmada' },
  { value: 'deposit', label: 'Pendiente de depósito' },
  { value: 'cancelled', label: 'Cancelada' },
]

function ReservationStatusBadge({ status }) {
  if (status === 'confirmed') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
        <CheckCircle className="w-3 h-3" /> Confirmada
      </span>
    )
  }
  if (status === 'cancelled') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-100 text-red-800">
        <XCircle className="w-3 h-3" /> Cancelada
      </span>
    )
  }
  if (status === 'deposit') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">
        <Clock className="w-3 h-3" /> Pend. depósito
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#e5edea] text-[#143f43]">
      <span className="size-1.5 rounded-full bg-current" /> Por revisar
    </span>
  )
}

export function GroupReservationsWorkspaceSection({ reservations = [] }) {
  const [activeTab, setActiveTab] = useState('list') // 'list' | 'map'
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchFilter, setSearchFilter] = useState('')

  // Estados de modales
  const [inspectReservation, setInspectReservation] = useState(null)
  const [cancelModalReservation, setCancelModalReservation] = useState(null)
  const [reassignModalReservation, setReassignModalReservation] = useState(null)

  // Datos para el formulario de cancelación
  const [cancelReason, setCancelReason] = useState('Cancelación voluntaria por el cliente')
  const [refundDecision, setRefundDecision] = useState('reembolsado') // 'reembolsado' | 'penalidad'
  const [cancelNotes, setCancelNotes] = useState('')

  // Filtros para la vista de mapa de mesas
  const [mapDate, setMapDate] = useState(todayLocalISO())
  const [mapTime, setMapTime] = useState('1:30 pm')
  const [mapZoneFilter, setMapZoneFilter] = useState('all')
  const dataVersion = useStorageVersion()

  const visibleReservations = reservations.filter((r) => {
    const matchStatus = statusFilter === 'all' || r.status === statusFilter
    const matchSearch =
      r.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      r.id.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (r.tableId && r.tableId.toLowerCase().includes(searchFilter.toLowerCase())) ||
      (r.phone && r.phone.includes(searchFilter)) ||
      (r.email && r.email.toLowerCase().includes(searchFilter.toLowerCase()))
    return matchStatus && matchSearch
  })

  // Obtener estado de mesas para la fecha y turno seleccionados en el mapa
  const tableStatusData = useMemo(() => {
    return getTableStatusList({
      date: mapDate,
      time: mapTime,
      zone: mapZoneFilter === 'all' ? null : mapZoneFilter,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dataVersion recalcula al llegar datos de la API
  }, [mapDate, mapTime, mapZoneFilter, dataVersion])

  // Mesas disponibles para reasignar a la reserva seleccionada
  const availableTablesForReassign = useMemo(() => {
    if (!reassignModalReservation) return []
    const list = getTableStatusList({
      date: reassignModalReservation.date,
      time: reassignModalReservation.time,
    })
    return list.filter((t) => t.isAvailable || t.id === reassignModalReservation.tableId)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dataVersion recalcula al llegar datos de la API
  }, [reassignModalReservation, dataVersion])

  const handleStatusChange = (id, newStatus) => {
    const newDepState = newStatus === 'confirmed' ? 'Garantía Confirmada' : newStatus === 'cancelled' ? 'Cancelado' : 'Pendiente'
    updateReservationStatus(id, newStatus, newDepState)
    if (inspectReservation && inspectReservation.id === id) {
      setInspectReservation((prev) => ({ ...prev, status: newStatus, depositState: newDepState }))
    }
  }

  const handleDelete = (id) => {
    if (window.confirm(`¿Estás seguro de eliminar la reserva ${id}? La mesa asociada se liberará de inmediato.`)) {
      deleteReservation(id)
      if (inspectReservation?.id === id) setInspectReservation(null)
    }
  }

  const handleOpenCancelModal = (res) => {
    const eligibility = checkCancellationRefundEligibility(res)
    setRefundDecision(eligibility.isEligible ? 'reembolsado' : 'penalidad')
    setCancelReason('Cancelación solicitada por el cliente')
    setCancelNotes('')
    setCancelModalReservation(res)
  }

  const handleConfirmCancel = () => {
    if (!cancelModalReservation) return
    processAdminCancellation(cancelModalReservation.id, {
      reason: cancelReason,
      refundDecision: refundDecision,
      notes: cancelNotes,
    })
    setCancelModalReservation(null)
    if (inspectReservation?.id === cancelModalReservation.id) {
      setInspectReservation(null)
    }
  }

  const handleConfirmReassign = (newTableId) => {
    if (!reassignModalReservation) return
    reassignReservationTable(reassignModalReservation.id, newTableId)
    setReassignModalReservation(null)
    if (inspectReservation?.id === reassignModalReservation.id) {
      setInspectReservation((prev) => ({ ...prev, tableId: newTableId }))
    }
  }

  const handleToggleBlock = (tableId, currentStatus) => {
    if (currentStatus === 'blocked') {
      toggleBlockTable({ tableId, date: mapDate })
    } else {
      const customReason = prompt('Motivo del bloqueo de la mesa (ej. Mantenimiento, Reserva telefónica):', 'Reserva telefónica')
      if (customReason !== null) {
        toggleBlockTable({ tableId, date: mapDate, reason: customReason || 'Bloqueada por administración' })
      }
    }
  }

  const handleWhatsAppContact = (res) => {
    const phoneClean = (res.phone || '').replace(/[^0-9]/g, '')
    const targetPhone = phoneClean.length === 9 ? `51${phoneClean}` : phoneClean || '51999999999'
    const text = encodeURIComponent(
      `¡Hola ${res.name}! Te saludamos de El Salto del Fraile respecto a tu reserva #${res.id} para el ${res.date} a las ${res.time} (Mesa ${res.tableId || 'Asignada'} - ${res.zone}).`
    )
    window.open(`https://wa.me/${targetPhone}?text=${text}`, '_blank')
  }

  const handleExport = () => {
    exportToCSV('reservas-el-salto-del-fraile', visibleReservations)
  }

  const totalOccupied = tableStatusData.filter((t) => !t.isAvailable).length
  const totalTables = tableStatusData.length

  return (
    <section className="flex min-h-screen flex-1 flex-col gap-6 bg-[#f6f3ed] p-6 md:p-8" aria-label="Reservas grupales">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-3xl font-semibold text-[#213b3d]">
            Control de Reservas & Mesas
          </h1>
          <p className="mt-1 text-xs text-[#687674]">
            Auditoría de clientes, verificación de pagos de garantía (S/ 50.00) y gestión de cancelaciones
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Selector de Pestañas */}
          <div className="inline-flex rounded-xl bg-white border border-[#d6dcd4] p-1 shadow-sm">
            <button
              onClick={() => setActiveTab('list')}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === 'list' ? 'bg-[#143f43] text-white shadow-sm' : 'text-[#687674] hover:text-[#213b3d]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Lista de Reservas</span>
            </button>
            <button
              onClick={() => setActiveTab('map')}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === 'map' ? 'bg-[#143f43] text-white shadow-sm' : 'text-[#687674] hover:text-[#213b3d]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Mapa de Mesas</span>
              {totalOccupied > 0 && (
                <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center font-bold">
                  {totalOccupied}
                </span>
              )}
            </button>
          </div>

          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-xl border border-[#d6dcd4] bg-white px-4 py-2 text-xs font-semibold text-[#213b3d] hover:border-[#143f43] transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-[#143f43]" />
            <span>Exportar CSV</span>
          </button>
          <a
            href="/#reservas"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-[#143f43] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#213b3d] shadow-sm"
          >
            + Nueva reserva web
          </a>
        </div>
      </header>

      {/* ── VISTA 1: LISTADO DE RESERVAS ── */}
      {activeTab === 'list' && (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              placeholder="Buscar cliente, DNI, teléfono, mesa (T-01)..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="rounded-xl border border-[#d6dcd4] bg-white px-3.5 py-2 text-xs text-[#213b3d] placeholder:text-[#687674] focus:outline-none focus:border-[#143f43] w-80 shadow-sm"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-[#d6dcd4] bg-white px-3 py-2 text-xs text-[#213b3d] focus:outline-none focus:border-[#143f43] shadow-sm"
            >
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#d6dcd4] bg-white shadow-sm">
            <table className="w-full min-w-[920px] text-left text-xs">
              <thead className="border-b border-[#d6dcd4] bg-[#f6f3ed]">
                <tr>
                  <th className="px-4 py-3.5 font-semibold text-[#687674]">ID</th>
                  <th className="px-4 py-3.5 font-semibold text-[#687674]">Cliente / Contacto</th>
                  <th className="px-4 py-3.5 font-semibold text-[#687674]">Fecha y Turno</th>
                  <th className="px-4 py-3.5 font-semibold text-[#687674]">Mesa</th>
                  <th className="px-4 py-3.5 font-semibold text-[#687674]">Pax</th>
                  <th className="px-4 py-3.5 font-semibold text-[#687674]">Garantía S/ 50</th>
                  <th className="px-4 py-3.5 font-semibold text-[#687674]">Estado</th>
                  <th className="px-4 py-3.5 text-right font-semibold text-[#687674]">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d6dcd4]">
                {visibleReservations.map((res) => (
                  <tr
                    key={res.id}
                    onClick={() => setInspectReservation(res)}
                    className="hover:bg-[#f6f3ed]/70 transition-colors cursor-pointer group"
                  >
                    <td className="px-4 py-3.5 font-mono font-bold text-[#143f43]">
                      {res.id}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-[#213b3d] group-hover:text-[#143f43]">
                        {res.name}
                      </div>
                      <div className="text-[11px] text-[#687674] flex items-center gap-2 mt-0.5">
                        {res.phone && <span>📞 {res.phone}</span>}
                        {res.email && <span className="truncate max-w-[150px]">✉️ {res.email}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#213b3d]">
                      <div className="font-medium">{res.date}</div>
                      <div className="text-[11px] text-[#687674]">{res.time}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#e5edea] text-[#143f43] font-mono font-bold text-xs">
                        {res.tableId ? `Mesa ${res.tableId}` : 'Por asignar'}
                      </span>
                      <div className="text-[10px] text-[#687674] mt-0.5">{res.zone}</div>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#213b3d]">
                      {res.people} pers.
                    </td>
                    <td className="px-4 py-3.5 text-[#213b3d]">
                      <div className="font-bold text-emerald-800">
                        {res.deposit || 'S/ 50.00'}
                      </div>
                      <div className="text-[10px] text-[#687674]">
                        {res.paymentMethod || 'Yape / Plin'}
                      </div>
                      {res.paymentReference && (
                        <div className="text-[9px] font-mono text-[#143f43]">
                          Ref: {res.paymentReference}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <ReservationStatusBadge status={res.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center gap-1">
                        {/* Botón WhatsApp directo */}
                        <button
                          onClick={() => handleWhatsAppContact(res)}
                          title="Enviar mensaje por WhatsApp"
                          className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-50 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </button>

                        {/* Botón ver ficha */}
                        <button
                          onClick={() => setInspectReservation(res)}
                          title="Ver y verificar ficha de cliente"
                          className="p-1.5 rounded-lg text-blue-700 hover:bg-blue-50 transition-colors"
                        >
                          <User className="w-4 h-4" />
                        </button>

                        {/* Botón cancelar con auditoría de reembolso */}
                        {res.status !== 'cancelled' && (
                          <button
                            onClick={() => handleOpenCancelModal(res)}
                            title="Cancelar reserva / Gestionar devolución de S/ 50"
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}

                        {/* Eliminar registro */}
                        <button
                          onClick={() => handleDelete(res.id)}
                          title="Eliminar registro"
                          className="p-1.5 rounded-lg text-gray-400 hover:text-red-700 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {visibleReservations.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center text-sm text-[#687674]">
                      No se encontraron reservas con los filtros aplicados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ── VISTA 2: MAPA EN VIVO DE MESAS & DISPONIBILIDAD ── */}
      {activeTab === 'map' && (
        <div className="flex flex-col gap-6">
          {/* Controles de fecha, turno y estadísticas */}
          <div className="bg-white p-5 rounded-2xl border border-[#d6dcd4] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-[#687674] mb-1">
                  Fecha de consulta
                </label>
                <input
                  type="date"
                  value={mapDate}
                  onChange={(e) => setMapDate(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-[#d6dcd4] text-xs font-semibold text-[#213b3d] bg-[#f6f3ed]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-[#687674] mb-1">
                  Horario / Turno
                </label>
                <select
                  value={mapTime}
                  onChange={(e) => setMapTime(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-[#d6dcd4] text-xs font-semibold text-[#213b3d] bg-[#f6f3ed]"
                >
                  <optgroup label="Almuerzo">
                    <option value="12:30 pm">12:30 pm</option>
                    <option value="1:30 pm">1:30 pm</option>
                    <option value="2:30 pm">2:30 pm</option>
                    <option value="3:30 pm">3:30 pm</option>
                  </optgroup>
                  <optgroup label="Cena & Noche">
                    <option value="6:30 pm">6:30 pm</option>
                    <option value="7:30 pm">7:30 pm</option>
                    <option value="8:30 pm">8:30 pm</option>
                    <option value="9:30 pm">9:30 pm</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-[#687674] mb-1">
                  Zona
                </label>
                <select
                  value={mapZoneFilter}
                  onChange={(e) => setMapZoneFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-[#d6dcd4] text-xs font-semibold text-[#213b3d] bg-[#f6f3ed]"
                >
                  <option value="all">Todas las zonas</option>
                  <option value="Terraza Frente al Mar">Terraza Frente al Mar</option>
                  <option value="Salón Histórico">Salón Histórico</option>
                  <option value="Bar & Lounge Panorámico">Bar & Lounge</option>
                </select>
              </div>
            </div>

            {/* Ocupación Stats */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="font-semibold text-[#213b3d]">Libres: {totalTables - totalOccupied}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="font-semibold text-[#213b3d]">Ocupadas: {totalOccupied}</span>
              </div>
              <div className="bg-[#f6f3ed] px-3 py-1 rounded-lg font-mono font-bold text-[#143f43]">
                {Math.round((totalOccupied / (totalTables || 1)) * 100)}% Ocupación
              </div>
            </div>
          </div>

          {/* Grid de Mesas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tableStatusData.map((table) => {
              const isOccupied = !table.isAvailable
              const isBlocked = table.status === 'blocked'
              const res = table.reservation

              return (
                <div
                  key={table.id}
                  onClick={() => {
                    if (res) setInspectReservation(res)
                  }}
                  className={`rounded-2xl border p-5 flex flex-col justify-between transition-all shadow-sm ${
                    isBlocked
                      ? 'border-amber-200 bg-amber-50/70'
                      : isOccupied
                      ? 'border-red-200 bg-red-50/70 hover:border-red-400 cursor-pointer'
                      : 'border-emerald-200 bg-white hover:border-emerald-500 hover:shadow-md'
                  }`}
                >
                  <div>
                    {/* Header card mesa */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{table.icon}</span>
                        <div>
                          <h3 className="font-mono font-bold text-base text-[#213b3d]">
                            Mesa {table.id}
                          </h3>
                          <span className="text-[10px] text-[#687674]">{table.zone}</span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          isBlocked
                            ? 'bg-amber-200 text-amber-900'
                            : isOccupied
                            ? 'bg-red-200 text-red-900'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {isBlocked ? 'Bloqueada' : isOccupied ? 'Ocupada' : 'Libre'}
                      </span>
                    </div>

                    {/* Detalles */}
                    <div className="mt-4 pt-3 border-t border-black/5 text-xs text-[#213b3d] space-y-1">
                      <div className="flex items-center justify-between text-[#687674]">
                        <span>Capacidad:</span>
                        <span className="font-semibold text-[#213b3d]">Hasta {table.capacity} personas</span>
                      </div>
                      <div className="text-[11px] text-[#687674] italic">
                        {table.view}
                      </div>

                      {/* Info de reserva activa */}
                      {res && (
                        <div className="mt-3 p-2.5 rounded-xl bg-white border border-red-200 text-[11px] space-y-0.5">
                          <p className="font-bold text-red-900">{res.name}</p>
                          <p className="text-[#687674]">
                            {res.id} · {res.people} pers. ({res.time})
                          </p>
                          <p className="text-[10px] text-emerald-700 font-semibold">
                            Garantía: {res.deposit || 'S/ 50.00'} ({res.paymentMethod || 'Yape'})
                          </p>
                        </div>
                      )}

                      {/* Motivo de bloqueo */}
                      {isBlocked && (
                        <div className="mt-3 p-2.5 rounded-xl bg-white border border-amber-200 text-[11px] text-amber-900">
                          <span className="font-semibold block">Motivo de bloqueo:</span>
                          {table.reason}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Acciones de administración de la mesa */}
                  <div className="mt-5 pt-3 border-t border-black/5 flex items-center justify-between gap-2" onClick={(e) => e.stopPropagation()}>
                    {isOccupied && res ? (
                      <div className="flex items-center gap-1.5 w-full">
                        <button
                          type="button"
                          onClick={() => setInspectReservation(res)}
                          className="flex-1 py-1.5 rounded-lg bg-white border border-line hover:bg-mist text-ink text-[11px] font-semibold transition-colors flex items-center justify-center gap-1"
                        >
                          <User className="w-3.5 h-3.5 text-blue-600" />
                          <span>Ver Ficha</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenCancelModal(res)}
                          className="py-1.5 px-3 rounded-lg bg-red-100 hover:bg-red-200 text-red-800 text-[11px] font-semibold transition-colors flex items-center justify-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Cancelar</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleToggleBlock(table.id, table.status)}
                        className={`w-full py-1.5 rounded-lg text-[11px] font-semibold transition-colors flex items-center justify-center gap-1 ${
                          isBlocked
                            ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800'
                            : 'bg-amber-100 hover:bg-amber-200 text-amber-900'
                        }`}
                      >
                        {isBlocked ? (
                          <>
                            <Unlock className="w-3.5 h-3.5" />
                            <span>Desbloquear mesa</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            <span>Bloquear mesa</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ── MODAL 1: FICHA DE AUDITORÍA Y VERIFICACIÓN DEL CLIENTE ── */}
      {inspectReservation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#d6dcd4] p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            {/* Cabecera */}
            <div className="flex items-start justify-between border-b border-[#d6dcd4] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-lg text-[#143f43]">
                    {inspectReservation.id}
                  </span>
                  <ReservationStatusBadge status={inspectReservation.status} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#213b3d] mt-1">
                  {inspectReservation.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectReservation(null)}
                className="text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Acciones de Contacto Rápido */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleWhatsAppContact(inspectReservation)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl text-xs font-semibold shadow transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contactar por WhatsApp</span>
              </button>
              {inspectReservation.phone && (
                <a
                  href={`tel:${inspectReservation.phone}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 border border-[#d6dcd4] hover:bg-gray-50 text-[#213b3d] rounded-xl text-xs font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#143f43]" />
                  <span>Llamar</span>
                </a>
              )}
              {inspectReservation.email && (
                <a
                  href={`mailto:${inspectReservation.email}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 border border-[#d6dcd4] hover:bg-gray-50 text-[#213b3d] rounded-xl text-xs font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#143f43]" />
                  <span>Email</span>
                </a>
              )}
            </div>

            {/* Datos de la Reserva y Mesa */}
            <div className="mt-6 space-y-4 text-xs">
              <div className="bg-[#f6f3ed] p-4 rounded-xl border border-[#d6dcd4] space-y-2">
                <div className="flex justify-between items-center pb-2 border-b border-[#d6dcd4]">
                  <span className="text-[#687674]">Mesa Asignada:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#143f43] font-mono">
                      Mesa {inspectReservation.tableId || 'Sin asignar'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setReassignModalReservation(inspectReservation)}
                      className="text-[11px] text-[#143f43] underline font-semibold flex items-center gap-0.5"
                    >
                      <Edit3 className="w-3 h-3" /> Reasignar
                    </button>
                  </div>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#687674]">Zona:</span>
                  <span className="font-semibold text-[#213b3d]">{inspectReservation.zone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#687674]">Fecha y Turno:</span>
                  <span className="font-semibold text-[#213b3d]">
                    {inspectReservation.date} · {inspectReservation.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#687674]">Número de comensales:</span>
                  <span className="font-semibold text-[#213b3d]">{inspectReservation.people} personas</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#687674]">Motivo / Ocasión:</span>
                  <span className="font-semibold text-[#213b3d]">{inspectReservation.occasion || 'Regular'}</span>
                </div>
                {inspectReservation.notes && (
                  <div className="pt-2 border-t border-[#d6dcd4]">
                    <span className="text-[#687674] block mb-1">Notas / Peticiones del cliente:</span>
                    <p className="bg-white p-2.5 rounded-lg border border-[#d6dcd4] text-[#213b3d]">
                      {inspectReservation.notes}
                    </p>
                  </div>
                )}
              </div>

              {/* Auditoría de Cobro de Garantía */}
              <div className="bg-[#f0f5f3] p-4 rounded-xl border border-[#bcd3c7] space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-[#bcd3c7]">
                  <span className="font-semibold text-[#143f43] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Auditoría de Garantía de Reserva
                  </span>
                  <span className="font-bold text-sm text-emerald-800">
                    {inspectReservation.deposit || 'S/ 50.00'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#687674]">Método de Pago:</span>
                  <span className="font-semibold text-[#213b3d]">
                    {inspectReservation.paymentMethod || 'Yape / Plin'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#687674]">N° Operación / Referencia:</span>
                  <span className="font-mono font-bold text-[#143f43]">
                    {inspectReservation.paymentReference || 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#687674]">Estado del Cobro:</span>
                  <span className="font-semibold text-emerald-700">
                    {inspectReservation.depositState || 'Pagado'}
                  </span>
                </div>
              </div>

              {/* Semáforo de Cancelación (Regla 2 Horas) */}
              {(() => {
                const eligibility = checkCancellationRefundEligibility(inspectReservation)
                return (
                  <div
                    className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
                      eligibility.isEligible
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    {eligibility.isEligible ? (
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span className="font-semibold block">Regla de Cancelación (2 horas previas):</span>
                      <p className="text-[11px] mt-0.5 leading-relaxed">{eligibility.message}</p>
                    </div>
                  </div>
                )
              })()}
            </div>

            {/* Botones de Pie de Ficha */}
            <div className="mt-6 pt-4 border-t border-[#d6dcd4] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleDelete(inspectReservation.id)}
                className="text-xs text-red-600 hover:underline font-medium"
              >
                Eliminar registro
              </button>

              <div className="flex items-center gap-2">
                {inspectReservation.status !== 'confirmed' && inspectReservation.status !== 'cancelled' && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(inspectReservation.id, 'confirmed')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                  >
                    Confirmar Reserva
                  </button>
                )}

                {inspectReservation.status !== 'cancelled' ? (
                  <button
                    type="button"
                    onClick={() => handleOpenCancelModal(inspectReservation)}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors"
                  >
                    Cancelar Reserva
                  </button>
                ) : (
                  <span className="text-xs text-red-600 font-semibold italic">
                    Reserva Cancelada ({inspectReservation.depositState})
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL 2: CANCELACIÓN ASISTIDA CON AUDITORÍA DE REEMBOLSO ── */}
      {cancelModalReservation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-red-200 p-6 md:p-8">
            <div className="flex items-start justify-between border-b border-[#d6dcd4] pb-3 mb-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-red-600 tracking-wider">
                  Auditoría de Cancelación
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#213b3d]">
                  Cancelar Reserva #{cancelModalReservation.id}
                </h3>
                <p className="text-xs text-[#687674] mt-0.5">
                  Titular: {cancelModalReservation.name} · Mesa {cancelModalReservation.tableId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCancelModalReservation(null)}
                className="text-gray-400 hover:text-gray-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cálculo de elegibilidad de reembolso */}
            {(() => {
              const eligibility = checkCancellationRefundEligibility(cancelModalReservation)
              return (
                <div
                  className={`p-4 rounded-xl border text-xs mb-4 ${
                    eligibility.isEligible
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-red-50 border-red-300 text-red-950'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm mb-1">
                    {eligibility.isEligible ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        <span>Aplica Reembolso del 100% (S/ 50.00)</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <span>Fuera de Plazo (Retención de S/ 50.00)</span>
                      </>
                    )}
                  </div>
                  <p className="text-[11px] leading-relaxed">{eligibility.message}</p>
                </div>
              )
            })()}

            {/* Opciones del Administrador */}
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#143f43] mb-1.5">
                  Decisión sobre la Garantía de S/ 50.00:
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 p-3 rounded-xl border border-[#d6dcd4] bg-white cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="refundDecision"
                      value="reembolsado"
                      checked={refundDecision === 'reembolsado'}
                      onChange={() => setRefundDecision('reembolsado')}
                      className="text-[#143f43] focus:ring-[#143f43]"
                    />
                    <div>
                      <span className="font-semibold block text-[#213b3d]">
                        Reembolsar S/ 50.00 al cliente
                      </span>
                      <span className="text-[11px] text-[#687674]">
                        Devolución vía Yape/Plin o abono a tarjeta por cancelación a tiempo.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-center gap-2 p-3 rounded-xl border border-[#d6dcd4] bg-white cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="refundDecision"
                      value="penalidad"
                      checked={refundDecision === 'penalidad'}
                      onChange={() => setRefundDecision('penalidad')}
                      className="text-[#143f43] focus:ring-[#143f43]"
                    />
                    <div>
                      <span className="font-semibold block text-[#213b3d]">
                        Retener S/ 50.00 como penalidad
                      </span>
                      <span className="text-[11px] text-[#687674]">
                        Aplica si el cliente canceló con menos de 2 horas de anticipación o no asistió.
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#143f43] mb-1">
                  Motivo de la Cancelación:
                </label>
                <select
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#d6dcd4] text-xs bg-white text-[#213b3d]"
                >
                  <option value="Cancelación voluntaria por el cliente">Cancelación solicitada por el cliente</option>
                  <option value="Inasistencia del cliente (No-Show)">Inasistencia del cliente (No-Show)</option>
                  <option value="Cambio de fecha / Reprogramación">Cambio de fecha / Reprogramación</option>
                  <option value="Fuerza mayor / Cierre de terraza">Fuerza mayor / Cierre de terraza por clima</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#143f43] mb-1">
                  Notas de Auditoría Interna:
                </label>
                <textarea
                  rows="2"
                  value={cancelNotes}
                  onChange={(e) => setCancelNotes(e.target.value)}
                  placeholder="Detalles de la llamada o comprobante de devolución si aplica..."
                  className="w-full px-3 py-2 rounded-xl border border-[#d6dcd4] text-xs bg-white text-[#213b3d]"
                />
              </div>

              <div className="p-3 bg-red-50 rounded-xl border border-red-200 text-[11px] text-red-900">
                ⚡ <strong>Atención:</strong> Al confirmar, la <strong>Mesa {cancelModalReservation.tableId}</strong> quedará liberada al instante en el mapa y en la web pública para ser reservada por otros clientes.
              </div>
            </div>

            {/* Botones */}
            <div className="mt-6 pt-3 border-t border-[#d6dcd4] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setCancelModalReservation(null)}
                className="px-4 py-2 text-xs font-semibold text-[#687674] hover:text-[#213b3d]"
              >
                Volver
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow transition-colors"
              >
                Confirmar Cancelación y Liberar Mesa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL 3: REASIGNACIÓN DE MESA ── */}
      {reassignModalReservation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#d6dcd4] p-6">
            <div className="flex items-start justify-between border-b border-[#d6dcd4] pb-3 mb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#213b3d]">
                  Reasignar Mesa para #{reassignModalReservation.id}
                </h3>
                <p className="text-xs text-[#687674] mt-0.5">
                  {reassignModalReservation.name} · {reassignModalReservation.people} personas ({reassignModalReservation.time})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReassignModalReservation(null)}
                className="text-gray-400 hover:text-gray-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#687674] mb-3">
              Selecciona una mesa disponible para esta fecha y horario:
            </p>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {availableTablesForReassign.map((table) => {
                const isCurrent = table.id === reassignModalReservation.tableId
                return (
                  <button
                    key={table.id}
                    type="button"
                    onClick={() => handleConfirmReassign(table.id)}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-colors ${
                      isCurrent
                        ? 'border-[#143f43] bg-[#e5edea]'
                        : 'border-[#d6dcd4] bg-white hover:border-[#143f43] hover:bg-gray-50'
                    }`}
                  >
                    <div>
                      <span className="font-mono font-bold text-xs text-[#143f43]">
                        Mesa {table.id} ({table.zone})
                      </span>
                      <p className="text-[10px] text-[#687674]">
                        {table.view} · Capacidad hasta {table.capacity} pers.
                      </p>
                    </div>
                    {isCurrent ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#143f43] text-white">
                        Actual
                      </span>
                    ) : (
                      <span className="text-[10px] font-semibold text-emerald-700">
                        Asignar →
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-[#d6dcd4] flex justify-end">
              <button
                type="button"
                onClick={() => setReassignModalReservation(null)}
                className="px-4 py-2 text-xs font-semibold text-[#687674]"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default GroupReservationsWorkspaceSection

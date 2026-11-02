'use client'

import { useState } from 'react'
import { BriefcaseBusiness, Check, CircleCheck, Mail, Users, Download, Trash2 } from 'lucide-react'
import { cn } from '../lib/utils'
import { FilterSelect, Panel, PrimaryButton, SearchField, StatusBadge } from './AdminUiElements'
import { getJobApplications, getSubscribers, exportToCSV, deleteMessage } from '../lib/storageService'

const contactStatusMeta = {
  pending: { label: 'Pendiente', tone: 'draft' },
  attended: { label: 'Atendido', tone: 'published' },
}

function DetailItem({ label, children }) {
  return (
    <div>
      <dt className="text-xs text-subtle font-medium">{label}</dt>
      <dd className="mt-1 text-sm text-ink">{children}</dd>
    </div>
  )
}

function ContactDetailPanel({ message, onToggleAttended, onDelete }) {
  if (!message) {
    return (
      <Panel className="p-8 text-subtle">Selecciona un mensaje para ver el detalle.</Panel>
    )
  }
  const meta = contactStatusMeta[message.status] || contactStatusMeta.pending
  const isAttended = message.status === 'attended'

  return (
    <Panel className="h-fit p-6 md:p-8" aria-labelledby="contact-detail-heading">
      <div className="flex items-start justify-between">
        <div>
          <h2 id="contact-detail-heading" className="text-xl font-semibold text-ink">
            Detalle de consulta
          </h2>
          <div className="mt-2 flex gap-2">
            <StatusBadge tone={meta.tone}>{meta.label}</StatusBadge>
            <StatusBadge tone="neutral">{message.read ? 'Leído' : 'Sin leer'}</StatusBadge>
          </div>
        </div>
        <button
          onClick={() => onDelete(message.id)}
          title="Eliminar mensaje"
          className="text-gray-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-4 border-b border-line pb-4 text-xs text-subtle">
        {message.id} · {message.receivedLong || message.received}
      </p>

      <dl className="mt-5 flex flex-col gap-4">
        <DetailItem label="Nombre y Apellido">{message.name}</DetailItem>
        <DetailItem label="Correo electrónico">
          <a href={`mailto:${message.email}`} className="text-[#143f43] hover:underline font-medium">
            {message.email}
          </a>
        </DetailItem>
        {message.phone && <DetailItem label="Teléfono">{message.phone}</DetailItem>}
        <DetailItem label="Asunto">{message.subject}</DetailItem>
        <div>
          <dt className="text-xs text-subtle font-medium">Mensaje</dt>
          <dd className="mt-1.5 rounded-xl bg-sand/50 p-4 text-sm leading-relaxed text-ink border border-line">
            {message.message}
          </dd>
        </div>
      </dl>

      <p className="mt-5 flex items-center gap-2 border-b border-line pb-5 text-xs text-subtle">
        <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-emerald-600" />
        Aceptó la Política de Privacidad al enviar el mensaje.
      </p>

      <PrimaryButton icon={Check} onClick={onToggleAttended} className="mt-5 w-full">
        {isAttended ? 'Marcar como pendiente' : 'Marcar como atendido'}
      </PrimaryButton>
    </Panel>
  )
}

export default function InboxWorkspaceSection({ messages = [], onMessagesChange, initialTab = 'contact' }) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [readFilter, setReadFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(messages[0]?.id)

  const applications = getJobApplications()
  const subscribers = getSubscribers()

  const unreadCount = messages.filter((m) => !m.read).length

  const visibleMessages = messages.filter((m) => {
    const text = `${m.name} ${m.email} ${m.subject} ${m.message || ''}`.toLowerCase()
    return (
      text.includes(query.trim().toLowerCase()) &&
      (statusFilter === 'all' || m.status === statusFilter) &&
      (readFilter === 'all' || (readFilter === 'read' ? m.read : !m.read))
    )
  })

  const selectMessage = (id) => {
    setSelectedId(id)
    onMessagesChange(messages.map((m) => (m.id === id ? { ...m, read: true } : m)))
  }

  const toggleAttended = () => {
    onMessagesChange(
      messages.map((m) =>
        m.id === selectedId ? { ...m, status: m.status === 'attended' ? 'pending' : 'attended' } : m,
      ),
    )
  }

  const handleDeleteMessage = (id) => {
    if (window.confirm('¿Deseas eliminar este mensaje?')) {
      const updated = deleteMessage(id)
      onMessagesChange(updated)
      if (selectedId === id) setSelectedId(updated[0]?.id)
    }
  }

  const handleExportCSV = () => {
    if (activeTab === 'contact') exportToCSV('mensajes-contacto', messages)
    if (activeTab === 'applications') exportToCSV('postulaciones-laborales', applications)
    if (activeTab === 'subscribers') exportToCSV('suscriptores-boletin', subscribers)
  }

  const tabs = [
    { id: 'contact', label: 'Mensajes Web', icon: Mail, meta: String(messages.length) },
    { id: 'applications', label: 'Bolsa Laboral', icon: BriefcaseBusiness, meta: String(applications.length) },
    { id: 'subscribers', label: 'Suscriptores', icon: Users, meta: String(subscribers.length) },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-ink">
            Bandeja de Entradas
          </h1>
          <p className="mt-1 text-sm text-subtle">
            Centraliza consultas del sitio web, solicitudes laborales y suscriptores del boletín.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-xs font-semibold text-ink hover:border-[#143f43] transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-[#143f43]" />
            <span>Exportar esta vista</span>
          </button>
          {unreadCount > 0 && (
            <StatusBadge tone="draft" className="text-xs">
              {unreadCount} sin leer
            </StatusBadge>
          )}
        </div>
      </div>

      <div role="tablist" aria-label="Tipo de registro" className="flex flex-wrap gap-2 border-b border-line">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-2.5 border-b-2 px-4 py-3 text-sm font-semibold transition-colors',
                isActive
                  ? 'border-[#143f43] text-[#143f43]'
                  : 'border-transparent text-subtle hover:text-ink',
              )}
            >
              <Icon className="size-4" />
              <span>{tab.label}</span>
              <span className="rounded-full bg-sand px-2 py-0.5 text-xs text-body font-mono">
                {tab.meta}
              </span>
            </button>
          )
        })}
      </div>

      {activeTab === 'contact' && (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-64">
              <SearchField
                placeholder="Buscar remitente o texto..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <FilterSelect
              label="Estado"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'Todos los estados' },
                { value: 'pending', label: 'Pendientes' },
                { value: 'attended', label: 'Atendidos' },
              ]}
            />
            <FilterSelect
              label="Lectura"
              value={readFilter}
              onChange={(e) => setReadFilter(e.target.value)}
              options={[
                { value: 'all', label: 'Todos' },
                { value: 'unread', label: 'Sin leer' },
                { value: 'read', label: 'Leídos' },
              ]}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <Panel className="overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-line bg-sand/30">
                <h2 className="text-base font-semibold text-ink">Mensajes Recibidos</h2>
                <p className="text-xs text-subtle">{visibleMessages.length} mensajes</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-sand text-subtle uppercase">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Remitente</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Asunto</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Estado</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Fecha</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {visibleMessages.map((m) => {
                      const meta = contactStatusMeta[m.status] || contactStatusMeta.pending
                      const isSelected = m.id === selectedId
                      return (
                        <tr
                          key={m.id}
                          onClick={() => selectMessage(m.id)}
                          className={cn('cursor-pointer transition-colors', isSelected ? 'bg-mist' : 'hover:bg-sand/20')}
                        >
                          <td className="px-4 py-3.5">
                            <span className={cn('block font-medium text-ink', !m.read && 'font-bold text-[#143f43]')}>
                              {m.name}
                            </span>
                            <span className="text-[11px] text-subtle">{m.email}</span>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={cn('block text-ink', !m.read && 'font-semibold')}>
                              {m.subject}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge tone={meta.tone}>{meta.label}</StatusBadge>
                          </td>
                          <td className="px-4 py-3.5 text-subtle text-[11px]">
                            {m.received}
                          </td>
                        </tr>
                      )
                    })}
                    {visibleMessages.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-subtle">
                          No hay mensajes que coincidan con la búsqueda.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Panel>

            <ContactDetailPanel
              message={messages.find((m) => m.id === selectedId)}
              onToggleAttended={toggleAttended}
              onDelete={handleDeleteMessage}
            />
          </div>
        </>
      )}

      {activeTab === 'applications' && (
        <div className="grid gap-6 md:grid-cols-2">
          {applications.map((app, idx) => (
            <Panel key={idx} className="p-6">
              <div className="flex items-start justify-between border-b border-line pb-3 mb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-ink">{app.name}</h3>
                  <p className="text-xs font-semibold text-[#143f43] mt-0.5">{app.nationality}</p>
                </div>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Postulación
                </span>
              </div>
              <dl className="flex flex-col gap-3 text-xs">
                <DetailItem label="Contacto">{app.contact}</DetailItem>
                <DetailItem label="Documento">{app.document}</DetailItem>
                <div>
                  <dt className="text-xs text-subtle font-medium">Perfil / Experiencia</dt>
                  <dd className="mt-1 rounded-lg bg-sand/40 p-3 text-xs leading-relaxed text-ink">
                    {app.message}
                  </dd>
                </div>
              </dl>
            </Panel>
          ))}
        </div>
      )}

      {activeTab === 'subscribers' && (
        <Panel className="p-6 overflow-hidden">
          <h3 className="font-serif text-xl font-semibold text-ink mb-4">
            Suscriptores al Boletín Gastronómico
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-sand text-subtle uppercase border-b border-line">
                <tr>
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Correo</th>
                  <th className="px-4 py-3">Fecha de Registro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {subscribers.map((sub, i) => (
                  <tr key={i} className="hover:bg-sand/20">
                    <td className="px-4 py-3 font-semibold text-ink">{sub.name}</td>
                    <td className="px-4 py-3 text-subtle font-mono">{sub.email}</td>
                    <td className="px-4 py-3 text-subtle">{sub.date || 'Reciente'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}
    </div>
  )
}

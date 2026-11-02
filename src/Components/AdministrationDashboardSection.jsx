import { ArrowRight, BriefcaseBusiness, CalendarDays, Files, Inbox, Pencil, Settings, Utensils } from 'lucide-react'
import { recentActivity, reservationRequests } from './AdminSampleData'
import { Panel, StatusBadge } from './AdminUiElements'

const summaryCards = [
  { title: 'Reservas por revisar', countKey: 'reservations', view: 'reservations', icon: CalendarDays },
  { title: 'Mensajes sin leer', countKey: 'unread', view: 'inbox', tab: 'contact', icon: Inbox },
  { title: 'Postulaciones nuevas', countKey: 'applications', view: 'inbox', tab: 'applications', icon: BriefcaseBusiness },
  { title: 'Borradores pendientes', countKey: 'drafts', view: 'contents', icon: Files },
]

const quickActions = [
  { label: 'Editar Inicio', contentId: 'inicio', icon: Pencil },
  { label: 'Actualizar Carta PDF', contentId: 'carta', icon: Utensils },
  { label: 'Gestionar promociones', contentId: 'promociones', icon: Files },
  { label: 'Editar horarios', contentId: 'datos-contacto', icon: Settings },
]

export function AdministrationDashboardSection({ counts, onNavigate, onEditPage }) {
  const pendingReservations = reservationRequests.filter((reservation) => reservation.status === 'review')

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-[#213b3d]">
            Buen día, Administrador
          </h1>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#687674]">
            Esto necesita tu atención.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('reservations')}
          className="inline-flex h-[38px] items-center gap-2 rounded bg-[#143f43] px-3.5 text-xs font-semibold text-white hover:bg-[#213b3d] focus:outline-none focus:ring-2 focus:ring-[#143f43]"
        >
          Revisar reservas
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Resumen">
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <Panel key={card.title} className="flex flex-col gap-3 p-5">
              <div className="flex items-center justify-between">
                <span className="text-[34px] font-medium tracking-tight text-[#143f43]">
                  {counts[card.countKey] ?? 0}
                </span>
                <Icon aria-hidden="true" className="size-5 text-[#143f43]" strokeWidth={1.5} />
              </div>
              <h2 className="text-[13px] font-semibold leading-relaxed text-[#213b3d]">{card.title}</h2>
              <button
                type="button"
                onClick={() => onNavigate(card.view, card.tab)}
                className="w-fit text-left text-[11px] text-[#687674] hover:text-[#143f43] focus:outline-none focus:underline"
              >
                Ver detalles →
              </button>
            </Panel>
          )
        })}
      </section>

      <Panel className="flex flex-col gap-[18px] p-[22px]">
        <h2 className="text-[15px] font-semibold text-[#213b3d]">Tareas rápidas</h2>
        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.label}
                type="button"
                onClick={() => onEditPage(action.contentId)}
                className="flex min-h-[54px] items-center gap-3 rounded bg-[#f6f3ed] p-3.5 text-left hover:bg-[#e5edea] focus:outline-none focus:ring-2 focus:ring-[#143f43]"
              >
                <Icon aria-hidden="true" className="size-[18px] shrink-0 text-[#143f43]" />
                <span className="flex-1 text-xs font-semibold text-[#213b3d]">{action.label}</span>
                <ArrowRight aria-hidden="true" className="size-4 text-[#143f43]" />
              </button>
            )
          })}
        </div>
      </Panel>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel className="flex flex-col gap-4 p-[22px]">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[15px] font-semibold text-[#213b3d]">Solicitudes por gestionar</h2>
            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="text-xs font-semibold text-[#143f43] focus:outline-none focus:underline"
            >
              Ver todas →
            </button>
          </div>
          <p className="text-xs leading-relaxed text-[#687674]">
            Revisa disponibilidad y coordina el depósito antes de confirmar.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead className="bg-[#f6f3ed] text-[10px] text-[#213b3d]">
                <tr>
                  {['ID', 'NOMBRE', 'FECHA', 'PERSONAS', 'ESTADO'].map((heading) => (
                    <th key={heading} className="px-2 py-2 font-semibold">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pendingReservations.slice(0, 4).map((reservation) => (
                  <tr key={reservation.id} className="border-b border-[#d6dcd4] text-[11px] text-[#213b3d]">
                    <td className="px-2 py-3 font-semibold">{reservation.id}</td>
                    <td className="px-2 py-3">{reservation.name}</td>
                    <td className="px-2 py-3">{reservation.date}</td>
                    <td className="px-2 py-3">{reservation.people}</td>
                    <td className="px-2 py-3">
                      <StatusBadge tone="draft">Por revisar</StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] leading-relaxed text-[#687674]">
            {pendingReservations.length} solicitudes pendientes de gestión · Ninguna se confirma automáticamente.
          </p>
        </Panel>

        <Panel className="flex flex-col gap-4 p-[22px]">
          <h2 className="text-[15px] font-semibold text-[#213b3d]">Actividad reciente</h2>
          {recentActivity.map((item, index) => (
            <div key={`${item.time}-${item.title}`} className="flex flex-col gap-1.5">
              <span className="text-[10px] text-[#687674]">{item.time}</span>
              <span className="text-xs font-semibold leading-relaxed text-[#213b3d]">{item.title}</span>
              <p className="text-[11px] leading-relaxed text-[#687674]">{item.detail}</p>
              {index < recentActivity.length - 1 && <div className="h-px w-full bg-[#d6dcd4]" />}
            </div>
          ))}
        </Panel>
      </div>

      <aside className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#d6dcd4] p-[18px]">
        <div>
          <p className="text-xs font-semibold text-[#213b3d]">Tu versión pública se mantiene intacta</p>
          <p className="mt-1 text-xs leading-relaxed text-[#687674]">
            Guardar un borrador no publica cambios.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contents')}
          className="inline-flex h-[38px] items-center gap-2 rounded border border-[#d6dcd4] bg-[#fffdfa] px-3.5 text-xs font-semibold text-[#143f43] hover:bg-[#f6f3ed] focus:outline-none focus:ring-2 focus:ring-[#143f43]"
        >
          Ir a contenidos
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </aside>
    </div>
  )
}

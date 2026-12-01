import { Armchair, CalendarDays, Files, Images, Inbox, LayoutGrid, LogOut, Settings2, UtensilsCrossed, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { BrandWordmark } from './AdminUiElements'

export const adminNavigationItems = [
  { id: 'dashboard', label: 'Resumen', icon: LayoutGrid },
  { id: 'contents', label: 'Contenidos del sitio', icon: Files, countKey: 'drafts' },
  { id: 'reservations', label: 'Reservas', icon: CalendarDays, countKey: 'reservations' },
  { id: 'menu', label: 'Carta', icon: UtensilsCrossed },
  { id: 'tables', label: 'Mesas', icon: Armchair },
  { id: 'inbox', label: 'Bandeja de entradas', icon: Inbox, countKey: 'unread' },
  { id: 'media', label: 'Recursos multimedia', icon: Images },
  { id: 'settings', label: 'Configuración', icon: Settings2 },
]

export default function AdminNavigationSidebarSection({ activeView, onNavigate, counts, isOpen, onClose, onLogout }) {
  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn('fixed inset-0 z-30 bg-ink/30 lg:hidden', isOpen ? 'block' : 'hidden')}
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-80 shrink-0 flex-col border-r border-line bg-surface transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 rounded p-2 text-ink hover:bg-sand lg:hidden"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">Cerrar menú</span>
        </button>

        <div className="px-9 pb-8 pt-9">
          <BrandWordmark className="w-fit" />
          <p className="mt-6 text-sm tracking-wide text-subtle">ADMINISTRACIÓN WEB</p>
        </div>

        <nav aria-label="Administración" className="px-5">
          <ul className="flex flex-col gap-1.5">
            {adminNavigationItems.map((item) => {
              const isActive = activeView === item.id
              const count = item.countKey ? counts[item.countKey] : null
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex w-full items-center gap-4 rounded-md px-4 py-3.5 text-left text-base text-ink transition-colors',
                      isActive ? 'bg-mist font-semibold' : 'hover:bg-sand/50',
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.5} />
                    <span className="flex-1">{item.label}</span>
                    {count > 0 && (
                      <span className="text-sm font-normal text-ink">
                        {count}
                        <span className="sr-only"> pendientes</span>
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mx-9 mt-10 border-t border-line pt-7">
          <p className="font-serif text-2xl italic text-subtle">Sea parte de la Leyenda</p>
          <p className="mt-3 text-sm text-subtle">La Herradura · Lima, Perú</p>
        </div>

        <div className="mt-auto border-t border-line mx-5 py-5">
          <div className="flex items-center gap-3 px-1">
            <span
              aria-hidden="true"
              className="flex size-10 items-center justify-center rounded-full bg-mist text-sm text-ink"
            >
              A
            </span>
            <div>
              <p className="font-semibold text-ink">Administrador</p>
              <p className="text-sm text-subtle">Personal autorizado</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="mt-4 flex items-center gap-3 rounded px-2 py-2 text-ink hover:bg-sand/50"
          >
            <LogOut aria-hidden="true" className="size-5" strokeWidth={1.5} />
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  )
}

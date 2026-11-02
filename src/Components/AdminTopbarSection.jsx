import { ArrowUpRight, Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SampleDataBadge } from './AdminUiElements'

export default function AdminTopbarSection({ currentLabel, onNavigateHome, onOpenMenu, showMenuButton = true }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-line bg-surface/95 px-5 py-5 backdrop-blur sm:px-8 lg:px-12">
      {showMenuButton && (
        <button
          type="button"
          onClick={onOpenMenu}
          className="rounded p-2 text-ink hover:bg-sand lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
          <span className="sr-only">Abrir menú</span>
        </button>
      )}

      <nav aria-label="Ruta de navegación" className="min-w-0 flex-1">
        <ol className="flex items-center gap-3 text-base">
          <li>
            <button type="button" onClick={onNavigateHome} className="text-subtle hover:text-ink">
              Administración
            </button>
          </li>
          <li aria-hidden="true" className="text-subtle">
            /
          </li>
          <li aria-current="page" className="truncate text-ink">
            {currentLabel}
          </li>
        </ol>
      </nav>

      <SampleDataBadge />
      <Link
        to="/"
        className="inline-flex items-center gap-2.5 rounded-md border border-line bg-surface px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-sand/50"
      >
        <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
        <span className="hidden sm:inline">Ver sitio público</span>
        <span className="sr-only sm:hidden">Ver sitio público</span>
      </Link>
    </header>
  )
}

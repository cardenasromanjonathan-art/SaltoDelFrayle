'use client'

import { useMemo, useState } from 'react'
import { Archive, Copy, File, FileText, Images, Plus, X } from 'lucide-react'
import { cn } from '../lib/utils'
import {
  FilterSelect,
  OutlineButton,
  Panel,
  PrimaryButton,
  SearchField,
  StatusBadge,
  contentStatusMeta,
} from './AdminUiElements'

const rowIcons = { page: File, document: FileText, media: Images }

const statusTabs = [
  { id: 'all', label: 'Todos los contenidos', match: (item) => item.status !== 'archived' },
  { id: 'draft', label: 'Con borrador', match: (item) => item.status === 'draft' || item.status === 'published-draft' },
  { id: 'published', label: 'Publicados', match: (item) => item.status === 'published' || item.status === 'published-draft' },
  { id: 'archived', label: 'Archivados', match: (item) => item.status === 'archived' },
]

function ArchiveConfirmDialog({ item, onCancel, onConfirm }) {
  const [typedTitle, setTypedTitle] = useState('')
  const matches = typedTitle.trim() === item.title

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="archive-dialog-title"
        className="w-full max-w-lg rounded-lg border border-line bg-surface p-7 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="archive-dialog-title" className="text-xl font-semibold text-ink">
            Archivar “{item.title}”
          </h2>
          <button type="button" onClick={onCancel} className="rounded p-1 text-subtle hover:bg-sand">
            <X className="size-5" aria-hidden="true" />
            <span className="sr-only">Cancelar</span>
          </button>
        </div>
        <p className="mt-3 text-subtle">
          Escribe el título exacto para confirmar. No elimina la información original ni publica cambios.
        </p>
        <label className="mt-5 block">
          <span className="text-sm font-semibold text-ink">Título del contenido</span>
          <input
            autoFocus
            value={typedTitle}
            onChange={(event) => setTypedTitle(event.target.value)}
            placeholder={item.title}
            className="mt-2 h-12 w-full rounded-md border border-line bg-surface px-4 text-body focus:border-ink focus:outline-none"
          />
        </label>
        <div className="mt-6 flex justify-end gap-3">
          <OutlineButton onClick={onCancel}>Cancelar</OutlineButton>
          <button
            type="button"
            disabled={!matches}
            onClick={onConfirm}
            className="rounded-md bg-wine px-5 py-3 text-[15px] font-semibold text-primary-foreground hover:bg-wine/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Archivar
          </button>
        </div>
      </div>
    </div>
  )
}

export default function SiteContentsWorkspaceSection({
  contents,
  onContentsChange,
  onEditContent,
  title = 'Contenidos del sitio',
  description = 'Organiza las páginas, secciones y recursos de la web pública.',
}) {
  const [activeTab, setActiveTab] = useState('all')
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(contents[0]?.id)
  const [archiveTarget, setArchiveTarget] = useState(null)

  const typeOptions = useMemo(
    () => [
      { value: 'all', label: 'Tipo: todos' },
      ...[...new Set(contents.map((item) => item.type))].map((type) => ({ value: type, label: type })),
    ],
    [contents],
  )

  const visibleContents = contents.filter((item) => {
    const tab = statusTabs.find((t) => t.id === activeTab)
    const text = `${item.title} ${item.location} ${item.type}`.toLowerCase()
    return (
      tab.match(item) &&
      text.includes(query.trim().toLowerCase()) &&
      (typeFilter === 'all' || item.type === typeFilter) &&
      (statusFilter === 'all' || item.status === statusFilter)
    )
  })

  const duplicateContent = (item) => {
    const copy = {
      ...item,
      id: `${item.id}-copia-${Date.now()}`,
      title: `${item.title} (copia)`,
      status: 'draft',
    }
    const index = contents.findIndex((c) => c.id === item.id)
    onContentsChange([...contents.slice(0, index + 1), copy, ...contents.slice(index + 1)])
    setSelectedId(copy.id)
  }

  const archiveContent = () => {
    onContentsChange(contents.map((c) => (c.id === archiveTarget.id ? { ...c, status: 'archived' } : c)))
    setArchiveTarget(null)
  }

  const createContent = () => {
    const id = `contenido-${Date.now()}`
    const isMediaContent = title === 'Recursos multimedia'
    const newContent = {
      id,
      title: isMediaContent ? 'Nuevo recurso multimedia' : 'Nuevo contenido',
      location: 'Borrador',
      type: isMediaContent ? 'Multimedia' : 'Página',
      status: 'draft',
      icon: isMediaContent ? 'media' : 'page',
    }
    onContentsChange([...contents, newContent])
    onEditContent(id)
  }

  const selectedItem = contents.find((c) => c.id === selectedId && c.status !== 'archived')

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h1>
          <p className="mt-3 text-lg text-subtle">{description}</p>
        </div>
        <PrimaryButton icon={Plus} onClick={createContent} className="shrink-0">
          Crear contenido
        </PrimaryButton>
      </div>

      <div role="tablist" aria-label="Filtrar por estado" className="flex flex-wrap gap-x-10 gap-y-2 border-b border-line">
        {statusTabs.map((tab) => {
          const isActive = tab.id === activeTab
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                '-mb-px border-b-2 pb-5 text-[17px] transition-colors',
                isActive ? 'border-ink font-semibold text-ink' : 'border-transparent text-subtle hover:text-ink',
              )}
            >
              {tab.label} · {contents.filter(tab.match).length}
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <SearchField
          label="Buscar contenido"
          placeholder="Buscar página, sección o documento"
          value={query}
          onChange={setQuery}
          className="lg:w-[30rem]"
        />
        <FilterSelect label="Filtrar por tipo" value={typeFilter} onChange={setTypeFilter} options={typeOptions} className="lg:w-52" />
        <FilterSelect
          label="Filtrar por estado"
          value={statusFilter}
          onChange={setStatusFilter}
          className="lg:w-48"
          options={[
            { value: 'all', label: 'Estado: todos' },
            { value: 'published', label: 'Publicado' },
            { value: 'published-draft', label: 'Publicado + borrador' },
            { value: 'draft', label: 'Borrador' },
            { value: 'archived', label: 'Archivado' },
          ]}
        />
        <p className="text-[15px] text-subtle lg:ml-auto">{visibleContents.length} contenidos</p>
      </div>

      <Panel className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="bg-sand text-sm uppercase text-body">
              <tr>
                <th scope="col" className="px-7 py-5 font-normal">Título / ubicación</th>
                <th scope="col" className="px-4 py-5 font-normal">Tipo</th>
                <th scope="col" className="px-4 py-5 font-normal">Estado</th>
                <th scope="col" className="px-4 py-5 font-normal">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {visibleContents.map((item) => {
                const RowIcon = rowIcons[item.icon]
                const meta = contentStatusMeta[item.status]
                const isSelected = item.id === selectedId
                return (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={cn('cursor-pointer border-t border-line transition-colors', isSelected ? 'bg-mist' : 'hover:bg-canvas')}
                  >
                    <td className="px-7 py-5">
                      <div className="flex items-center gap-5">
                        <RowIcon aria-hidden="true" className="size-6 shrink-0 text-ink" strokeWidth={1.5} />
                        <div>
                          <p className="text-[17px] font-semibold text-ink">{item.title}</p>
                          <p className="mt-1 text-sm text-subtle">{item.location}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-5 text-[17px] text-subtle">{item.type}</td>
                    <td className="px-4 py-5">
                      <StatusBadge tone={meta.tone}>{meta.label}</StatusBadge>
                    </td>
                    <td className="px-4 py-5">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            onEditContent(item.id)
                          }}
                          className="text-[17px] font-semibold text-ink hover:underline"
                        >
                          Editar<span className="sr-only"> {item.title}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            duplicateContent(item)
                          }}
                          className="inline-flex items-center gap-3 text-sm text-subtle hover:text-ink"
                        >
                          <Copy aria-hidden="true" className="size-5 text-ink" strokeWidth={1.75} />
                          Duplicar<span className="sr-only"> {item.title}</span>
                        </button>
                        {item.status !== 'archived' && (
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation()
                              setArchiveTarget(item)
                            }}
                            className="rounded p-1 text-ink hover:bg-sand"
                          >
                            <Archive aria-hidden="true" className="size-5" strokeWidth={1.75} />
                            <span className="sr-only">Archivar {item.title}</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
              {visibleContents.length === 0 && (
                <tr className="border-t border-line">
                  <td colSpan={4} className="px-7 py-12 text-center text-subtle">
                    No hay contenidos que coincidan con los filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between border-t border-line px-6 py-6 text-[15px] text-subtle">
          <p>
            Mostrando {visibleContents.length} de {contents.length} contenidos
          </p>
          <p>Página 1 de 1</p>
        </div>
      </Panel>

      <div className="flex flex-col gap-5 rounded-lg bg-sand px-6 py-6 sm:flex-row sm:items-center">
        <Archive aria-hidden="true" className="size-6 shrink-0 text-ink" strokeWidth={1.5} />
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-ink">Archivar requiere confirmación</h2>
          <p className="mt-1 text-[15px] text-subtle">
            Se solicitará confirmar el título antes de archivar. No elimina la información original ni publica cambios.
          </p>
        </div>
        <button
          type="button"
          disabled={!selectedItem}
          onClick={() => setArchiveTarget(selectedItem)}
          className="rounded-md border border-wine bg-surface px-5 py-3 text-[15px] font-semibold text-wine hover:bg-wine/5 disabled:opacity-40"
        >
          Archivar…
        </button>
      </div>

      {archiveTarget && (
        <ArchiveConfirmDialog item={archiveTarget} onCancel={() => setArchiveTarget(null)} onConfirm={archiveContent} />
      )}
    </div>
  )
}

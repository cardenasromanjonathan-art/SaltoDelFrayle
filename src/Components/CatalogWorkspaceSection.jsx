// Pantallas del panel para administrar la carta (platos) y las mesas: lista + panel lateral de crear/editar.
import { useEffect, useMemo, useState } from 'react'
import { Pencil, Plus, Trash2, UtensilsCrossed, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { FilterSelect, OutlineButton, Panel, PrimaryButton, SearchField } from './AdminUiElements'
import DishForm, { dishCategories } from './DishForm'
import TableForm from './TableForm'
import {
  createMenuItem,
  createTable,
  deleteMenuItem,
  deleteTable,
  getMenuItems,
  getTables,
  updateMenuItem,
  updateTable,
  useStorageVersion,
} from '../lib/storageService'

function CatalogWorkspace({ title, description, items, renderForm, nameOf = (item) => item.name, wide, columns, filter, emptyForm, toForm, onCreate, onUpdate, onDelete, itemLabel }) {
  const [query, setQuery] = useState('')
  const [filterValue, setFilterValue] = useState('all')
  const [form, setForm] = useState(null) // null = panel cerrado
  const [editingId, setEditingId] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!form) return
    const onKey = (e) => e.key === 'Escape' && setForm(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [form])

  const visible = items.filter(
    (item) =>
      (filterValue === 'all' || item[filter.key] === filterValue) &&
      JSON.stringify(item).toLowerCase().includes(query.trim().toLowerCase()),
  )

  const openForm = (item) => {
    setEditingId(item ? item.id : null)
    setForm(item ? toForm(item) : emptyForm)
  }

  const submit = async (event) => {
    event.preventDefault()
    setSaving(true)
    const ok = editingId ? await onUpdate(editingId, form) : await onCreate(form)
    setSaving(false)
    if (ok) setForm(null)
  }

  const remove = (item) => {
    if (window.confirm(`¿Eliminar ${itemLabel} "${nameOf(item)}"? Esta acción no se puede deshacer.`)) onDelete(item.id)
  }

  const formTitle = editingId ? `Editar ${itemLabel}` : `Nuevo ${itemLabel}`

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-ink">{title}</h1>
          <p className="mt-2 text-subtle">{description}</p>
        </div>
        <PrimaryButton icon={Plus} onClick={() => openForm(null)}>
          Agregar {itemLabel}
        </PrimaryButton>
      </div>

      <div className="flex flex-wrap gap-3">
        <SearchField label="Buscar" placeholder="Buscar…" value={query} onChange={setQuery} className="min-w-60 flex-1" />
        <FilterSelect label={filter.label} value={filterValue} onChange={setFilterValue} options={filter.options} className="w-64" />
      </div>

      <Panel className="overflow-x-auto">
        <table className="w-full text-left text-[15px]">
          <thead className="border-b border-line text-sm text-subtle">
            <tr>
              {columns.map((c) => (
                <th key={c.label} className="px-5 py-3 font-medium">
                  {c.label}
                </th>
              ))}
              <th className="px-5 py-3">
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.id} className="border-b border-line last:border-0 hover:bg-canvas/60">
                {columns.map((c) => (
                  <td key={c.label} className="px-5 py-3 text-ink">
                    {c.render(item)}
                  </td>
                ))}
                <td className="whitespace-nowrap px-5 py-3 text-right">
                  <button type="button" onClick={() => openForm(item)} title="Editar" className="rounded p-2 text-ink hover:bg-sand/50">
                    <Pencil className="size-4" aria-hidden="true" />
                    <span className="sr-only">Editar {nameOf(item)}</span>
                  </button>
                  <button type="button" onClick={() => remove(item)} title="Eliminar" className="rounded p-2 text-gray-500 hover:bg-red-50 hover:text-red-600">
                    <Trash2 className="size-4" aria-hidden="true" />
                    <span className="sr-only">Eliminar {nameOf(item)}</span>
                  </button>
                </td>
              </tr>
            ))}
            {!visible.length && (
              <tr>
                <td colSpan={columns.length + 1} className="px-5 py-8 text-center text-subtle">
                  No hay resultados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Panel>

      {form && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div aria-hidden="true" onClick={() => setForm(null)} className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" />
          <form
            onSubmit={submit}
            role="dialog"
            aria-modal="true"
            aria-label={formTitle}
            className={cn('relative flex h-full w-full flex-col bg-canvas shadow-2xl', wide ? 'max-w-5xl' : 'max-w-xl')}
          >
            <header className="flex items-center justify-between border-b border-line bg-surface px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-subtle">{title}</p>
                <h2 className="mt-1 font-serif text-2xl text-ink">{formTitle}</h2>
              </div>
              <button type="button" onClick={() => setForm(null)} className="rounded p-2 text-ink hover:bg-sand/50">
                <X className="size-5" aria-hidden="true" />
                <span className="sr-only">Cerrar</span>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-6">
              {renderForm({ form, setForm, isEditing: Boolean(editingId) })}
            </div>

            <footer className="flex justify-end gap-3 border-t border-line bg-surface px-6 py-4">
              <OutlineButton onClick={() => setForm(null)}>Cancelar</OutlineButton>
              <PrimaryButton type="submit" disabled={saving}>
                {saving ? 'Guardando…' : editingId ? 'Guardar cambios' : `Crear ${itemLabel}`}
              </PrimaryButton>
            </footer>
          </form>
        </div>
      )}
    </div>
  )
}

const categoryLabel = Object.fromEntries(dishCategories.map((c) => [c.value, c.label]))

export function MenuWorkspaceSection() {
  const version = useStorageVersion()
  // eslint-disable-next-line react-hooks/exhaustive-deps -- version cambia al llegar datos de la API
  const items = useMemo(() => getMenuItems(), [version])

  return (
    <CatalogWorkspace
      title="Carta"
      description="Agrega, edita o elimina los platos que se muestran en la carta digital."
      itemLabel="plato"
      items={items}
      wide
      renderForm={({ form, setForm }) => <DishForm form={form} setForm={setForm} dishes={items} />}
      nameOf={(d) => d.name}
      filter={{ key: 'category', label: 'Categoría', options: [{ value: 'all', label: 'Todas las categorías' }, ...dishCategories] }}
      columns={[
        {
          label: 'Plato',
          render: (d) => (
            <div className="flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-mist">
                {d.image ? <img src={d.image} alt="" className="size-full object-cover" /> : <UtensilsCrossed className="size-5 text-subtle" aria-hidden="true" />}
              </div>
              <span className="font-medium">{d.name}</span>
            </div>
          ),
        },
        { label: 'Categoría', render: (d) => categoryLabel[d.category] || d.category },
        {
          label: 'Etiquetas',
          render: (d) => (
            <div className="flex flex-wrap gap-1">
              {(d.tags || []).map((t) => (
                <span key={t} className="rounded-full bg-mist px-2 py-0.5 text-xs text-ink">
                  {t}
                </span>
              ))}
            </div>
          ),
        },
        { label: 'Precio', render: (d) => <span className="whitespace-nowrap font-serif text-lg font-semibold">S/ {Number(d.price).toFixed(2)}</span> },
      ]}
      emptyForm={{ name: '', category: dishCategories[0].value, price: '', spicyLevel: 0, tags: [], allergens: [], image: '', description: '', history: '' }}
      toForm={(d) => ({ ...d, tags: d.tags || [], allergens: d.allergens || [] })}
      onCreate={createMenuItem}
      onUpdate={updateMenuItem}
      onDelete={deleteMenuItem}
    />
  )
}

export function TablesWorkspaceSection() {
  const version = useStorageVersion()
  // eslint-disable-next-line react-hooks/exhaustive-deps -- version cambia al llegar datos de la API
  const items = useMemo(() => getTables(), [version])
  const zones = [...new Set(items.map((t) => t.zone))].map((z) => ({ value: z, label: z }))

  return (
    <CatalogWorkspace
      title="Mesas"
      description="Administra las mesas disponibles para reservas. Una mesa con reservas no se puede eliminar."
      itemLabel="mesa"
      items={items}
      filter={{ key: 'zone', label: 'Zona', options: [{ value: 'all', label: 'Todas las zonas' }, ...zones] }}
      nameOf={(t) => `Mesa ${t.number} · ${t.zone}`}
      renderForm={(props) => <TableForm {...props} tables={items} />}
      columns={[
        { label: 'Mesa', render: (t) => <span className="font-medium">{t.icon} Mesa {t.number}</span> },
        { label: 'Zona', render: (t) => t.zone },
        { label: 'Capacidad', render: (t) => `${t.capacity} ${t.capacity === 1 ? 'persona' : 'personas'}` },
        { label: 'Detalle', render: (t) => <span className="text-subtle">{t.view}</span> },
      ]}
      emptyForm={{ zone: items[0]?.zone || '', icon: items[0]?.icon || '', capacity: 2, view: '' }}
      toForm={(t) => ({ ...t })}
      onCreate={createTable}
      onUpdate={updateTable}
      onDelete={deleteTable}
    />
  )
}

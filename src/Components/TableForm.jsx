// Formulario de crear/editar mesa pensado para alguien sin conocimientos técnicos:
// se elige la zona con botones y la capacidad con − / +. El código y el número de mesa los pone la API.
import { Minus, Plus } from 'lucide-react'
import { cn } from '../lib/utils'
import { Field, Section, inputClass, pill } from './DishForm'

const ZONE_ICONS = ['🌊', '🏛️', '🍸', '🌿', '🌅', '🍷', '🎉', '🍽️']
const MIN_CAPACITY = 1
const MAX_CAPACITY = 50

export default function TableForm({ form, setForm, tables, isEditing }) {
  // Zonas existentes con su ícono (el de su primera mesa).
  const zones = [...new Map(tables.map((t) => [t.zone, t.icon])).entries()].map(([name, icon]) => ({ name, icon }))
  const isNewZone = form.newZone || (form.zone && !zones.some((z) => z.name === form.zone))
  const capacity = Number(form.capacity) || MIN_CAPACITY
  const setCapacity = (n) => setForm({ ...form, capacity: Math.min(MAX_CAPACITY, Math.max(MIN_CAPACITY, n)) })

  return (
    <div className="flex flex-col gap-5">
      <Section title="Zona">
        <div role="radiogroup" aria-label="Zona de la mesa" className="flex flex-wrap gap-2">
          {zones.map((z) => (
            <button
              key={z.name}
              type="button"
              role="radio"
              aria-checked={!isNewZone && form.zone === z.name}
              onClick={() => setForm({ ...form, zone: z.name, icon: z.icon, newZone: false })}
              className={pill(!isNewZone && form.zone === z.name)}
            >
              {z.icon} {z.name}
            </button>
          ))}
          <button
            type="button"
            role="radio"
            aria-checked={isNewZone}
            onClick={() => setForm({ ...form, zone: '', icon: ZONE_ICONS[0], newZone: true })}
            className={cn(pill(isNewZone), !isNewZone && 'border-dashed')}
          >
            <Plus className="-mt-0.5 mr-1 inline size-4" aria-hidden="true" />
            Nueva zona
          </button>
        </div>

        {isNewZone && (
          <div className="flex flex-col gap-4 rounded-md bg-canvas p-4">
            <Field label="Nombre de la nueva zona" htmlFor="table-zone">
              <input id="table-zone" required value={form.zone} onChange={(e) => setForm({ ...form, zone: e.target.value })} placeholder="Ej. Jardín Interior" className={inputClass} />
            </Field>
            <div>
              <p id="table-icon" className="mb-1.5 text-sm font-medium text-ink">Ícono de la zona</p>
              <div role="radiogroup" aria-labelledby="table-icon" className="flex flex-wrap gap-2">
                {ZONE_ICONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    role="radio"
                    aria-checked={form.icon === icon}
                    onClick={() => setForm({ ...form, icon })}
                    className={cn('flex size-11 items-center justify-center rounded-md border text-xl', form.icon === icon ? 'border-ink bg-mist' : 'border-line bg-surface hover:bg-sand/50')}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Section>

      <Section title="Capacidad">
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => setCapacity(capacity - 1)} disabled={capacity <= MIN_CAPACITY} className="flex size-12 items-center justify-center rounded-md border border-line bg-surface text-ink hover:bg-sand/50 disabled:opacity-40">
            <Minus className="size-5" aria-hidden="true" />
            <span className="sr-only">Una persona menos</span>
          </button>
          <p className="min-w-28 text-center" aria-live="polite">
            <span className="block font-serif text-4xl font-semibold text-ink">{capacity}</span>
            <span className="text-sm text-subtle">{capacity === 1 ? 'persona' : 'personas'}</span>
          </p>
          <button type="button" onClick={() => setCapacity(capacity + 1)} disabled={capacity >= MAX_CAPACITY} className="flex size-12 items-center justify-center rounded-md border border-line bg-surface text-ink hover:bg-sand/50 disabled:opacity-40">
            <Plus className="size-5" aria-hidden="true" />
            <span className="sr-only">Una persona más</span>
          </button>
        </div>
      </Section>

      <Section title="Detalles">
        <Field label="¿Qué tiene de especial esta mesa? (opcional)" htmlFor="table-view" hint="Se muestra al cliente cuando reserva.">
          <input id="table-view" value={form.view} onChange={(e) => setForm({ ...form, view: e.target.value })} placeholder="Ej. Primera fila frente al mar" className={inputClass} />
        </Field>
      </Section>

      {!isEditing && <p className="text-sm text-subtle">El número de mesa se asigna automáticamente al guardar.</p>}
    </div>
  )
}

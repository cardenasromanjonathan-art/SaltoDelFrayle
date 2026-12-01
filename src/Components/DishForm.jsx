// Formulario de crear/editar plato con vista previa en vivo de la tarjeta de la carta.
import { useEffect, useState } from 'react'
import { Check, ImageOff, LoaderCircle, Plus, Upload, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { categories } from './MenuDigital'
import { getImageList, uploadImage } from '../lib/storageService'

const UPLOAD_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_UPLOAD_MB = 5

export const inputClass =
  'w-full rounded-md border border-line bg-surface px-4 py-2.5 text-[15px] text-body focus:border-ink focus:outline-none'

export const dishCategories = categories.filter((c) => c.id !== 'all').map((c) => ({ value: c.id, label: c.label }))

const TAG_SUGGESTIONS = ['Recomendado', 'Especialidad', 'Marino', 'Nuevo', 'Vegetariano', 'Sin gluten']
const ALLERGEN_SUGGESTIONS = ['Pescado', 'Mariscos', 'Gluten', 'Lácteos', 'Huevo', 'Frutos secos', 'Soya']
const SPICY_LEVELS = [
  { value: 0, label: 'Sin picante', chilis: '' },
  { value: 1, label: 'Suave', chilis: '🌶️' },
  { value: 2, label: 'Medio', chilis: '🌶️🌶️' },
  { value: 3, label: 'Picante', chilis: '🌶️🌶️🌶️' },
]

export function Section({ title, children }) {
  return (
    <fieldset className="rounded-lg border border-line bg-surface p-5">
      <legend className="px-1 text-xs font-semibold uppercase tracking-widest text-subtle">{title}</legend>
      <div className="flex flex-col gap-4">{children}</div>
    </fieldset>
  )
}

export function Field({ label, htmlFor, hint, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-subtle">{hint}</p>}
    </div>
  )
}

export const pill = (active) =>
  cn(
    'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
    active ? 'border-ink bg-ink text-primary-foreground' : 'border-line bg-surface text-ink hover:bg-sand/50',
  )

// Chips: clic en una sugerencia para agregarla, o escribir y presionar Enter.
function ChipInput({ id, label, value, onChange, suggestions }) {
  const [text, setText] = useState('')
  const add = (chip) => {
    const clean = chip.trim()
    if (clean && !value.some((v) => v.toLowerCase() === clean.toLowerCase())) onChange([...value, clean])
    setText('')
  }
  const pending = suggestions.filter((s) => !value.includes(s))

  return (
    <Field label={label} htmlFor={id}>
      <div className="flex flex-wrap gap-1.5 rounded-md border border-line bg-surface p-2 focus-within:border-ink">
        {value.map((chip) => (
          <span key={chip} className="inline-flex items-center gap-1 rounded-full bg-ink py-1 pl-3 pr-1.5 text-sm text-primary-foreground">
            {chip}
            <button type="button" onClick={() => onChange(value.filter((v) => v !== chip))} className="rounded-full p-0.5 hover:bg-white/20">
              <X className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Quitar {chip}</span>
            </button>
          </span>
        ))}
        <input
          id={id}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault()
              add(text)
            } else if (e.key === 'Backspace' && !text && value.length) onChange(value.slice(0, -1))
          }}
          onBlur={() => add(text)}
          placeholder={value.length ? '' : 'Escribe y presiona Enter'}
          className="min-w-32 flex-1 bg-transparent px-1.5 py-1 text-[15px] text-body focus:outline-none"
        />
      </div>
      {pending.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {pending.map((s) => (
            <button key={s} type="button" onClick={() => add(s)} className="inline-flex items-center gap-1 rounded-full border border-dashed border-line px-2.5 py-0.5 text-xs text-subtle hover:border-ink hover:text-ink">
              <Plus className="size-3" aria-hidden="true" />
              {s}
            </button>
          ))}
        </div>
      )}
    </Field>
  )
}

// Misma tarjeta que la carta pública (MenuDigital), para ver el resultado antes de guardar.
function DishPreview({ dish }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#d6dcd4] bg-white shadow-lg">
      <div className="relative h-52 bg-[#e5edea]">
        {dish.image ? (
          <img src={dish.image} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-subtle">
            <ImageOff className="size-8" aria-hidden="true" />
            <span className="text-xs">Sin imagen</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-75" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {dish.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                'rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-sm',
                tag === 'Recomendado' ? 'bg-[#143f43] text-white' : tag === 'Especialidad' ? 'bg-[#e5b869] text-[#143f43]' : 'bg-white/95 text-[#213b3d]',
              )}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="absolute bottom-3 right-3 rounded-xl bg-white/95 px-3.5 py-1 font-serif text-lg font-bold text-[#143f43] shadow-md">
          S/ {(Number(dish.price) || 0).toFixed(2)}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-2xl font-semibold leading-tight text-[#213b3d]">{dish.name || 'Nombre del plato'}</h3>
        <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#687674]">{dish.description || 'La descripción del plato aparecerá aquí.'}</p>
        {dish.allergens.length > 0 && (
          <p className="mt-3 text-[11px] text-[#8a9895]">
            <span className="font-semibold text-[#687674]">Alérgenos:</span> {dish.allergens.join(', ')}
          </p>
        )}
      </div>
    </article>
  )
}

export default function DishForm({ form, setForm, dishes }) {
  const [images, setImages] = useState([])
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  useEffect(() => {
    getImageList().then(setImages)
  }, [])

  const onFile = async (event) => {
    const file = event.target.files[0]
    event.target.value = '' // permite volver a elegir el mismo archivo
    if (!file) return
    // Aviso rápido en el navegador; la API vuelve a validar.
    if (!UPLOAD_TYPES.includes(file.type)) return setUploadError('Solo se aceptan imágenes JPG, PNG o WEBP.')
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) return setUploadError(`La imagen pesa más de ${MAX_UPLOAD_MB} MB.`)
    setUploadError('')
    setUploading(true)
    try {
      const path = await uploadImage(file)
      setImages((list) => [path, ...list])
      setForm((f) => ({ ...f, image: path }))
    } catch (err) {
      setUploadError(err.message)
    } finally {
      setUploading(false)
    }
  }

  const set = (key) => (value) => setForm({ ...form, [key]: value })
  // Sugerencias = las fijas + las que ya usan otros platos.
  const used = (key) => [...new Set(dishes.flatMap((d) => d[key] || []))]

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="flex flex-col gap-5">
        <Section title="Información básica">
          <Field label="Nombre del plato *" htmlFor="dish-name">
            <input id="dish-name" required value={form.name} onChange={(e) => set('name')(e.target.value)} placeholder="Ej. Ceviche de conchas negras" className={inputClass} />
          </Field>

          <div>
            <p id="dish-category" className="mb-1.5 text-sm font-medium text-ink">Categoría *</p>
            <div role="radiogroup" aria-labelledby="dish-category" className="flex flex-wrap gap-2">
              {dishCategories.map((c) => (
                <button key={c.value} type="button" role="radio" aria-checked={form.category === c.value} onClick={() => set('category')(c.value)} className={pill(form.category === c.value)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Precio *" htmlFor="dish-price">
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-subtle">S/</span>
                <input id="dish-price" type="number" required min="0.01" step="0.01" value={form.price} onChange={(e) => set('price')(e.target.value)} placeholder="0.00" className={cn(inputClass, 'pl-11')} />
              </div>
            </Field>
            <div>
              <p id="dish-spicy" className="mb-1.5 text-sm font-medium text-ink">Nivel de picante</p>
              <div role="radiogroup" aria-labelledby="dish-spicy" className="grid grid-cols-4 gap-1.5">
                {SPICY_LEVELS.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    role="radio"
                    aria-checked={Number(form.spicyLevel) === s.value}
                    title={s.label}
                    onClick={() => set('spicyLevel')(s.value)}
                    className={cn(
                      'flex h-11 items-center justify-center rounded-md border text-xs transition-colors',
                      Number(form.spicyLevel) === s.value ? 'border-ink bg-mist font-semibold' : 'border-line bg-surface hover:bg-sand/50',
                    )}
                  >
                    {s.chilis || 'No'}
                    <span className="sr-only">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section title="Etiquetas y alérgenos">
          <ChipInput id="dish-tags" label="Etiquetas" value={form.tags} onChange={set('tags')} suggestions={[...new Set([...TAG_SUGGESTIONS, ...used('tags')])]} />
          <ChipInput id="dish-allergens" label="Alérgenos" value={form.allergens} onChange={set('allergens')} suggestions={[...new Set([...ALLERGEN_SUGGESTIONS, ...used('allergens')])]} />
        </Section>

        <Section title="Descripción">
          <Field label="Descripción corta" htmlFor="dish-description" hint="Se muestra en la tarjeta de la carta.">
            <textarea id="dish-description" rows={3} value={form.description} onChange={(e) => set('description')(e.target.value)} className={inputClass} />
          </Field>
          <Field label="Historia del plato" htmlFor="dish-history" hint="Se muestra al abrir “Maridaje & Historia”.">
            <textarea id="dish-history" rows={3} value={form.history} onChange={(e) => set('history')(e.target.value)} className={inputClass} />
          </Field>
        </Section>

        <Section title="Imagen">
          <div>
            <label
              className={cn(
                'flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed border-line bg-canvas px-4 py-6 text-center transition-colors hover:border-ink focus-within:border-ink',
                uploading && 'pointer-events-none opacity-60',
              )}
            >
              {uploading ? <LoaderCircle className="size-6 animate-spin text-ink" aria-hidden="true" /> : <Upload className="size-6 text-ink" aria-hidden="true" />}
              <span className="text-sm font-semibold text-ink">{uploading ? 'Subiendo imagen…' : 'Subir imagen desde tu computadora'}</span>
              <span className="text-xs text-subtle">JPG, PNG o WEBP · máximo {MAX_UPLOAD_MB} MB</span>
              <input type="file" accept={UPLOAD_TYPES.join(',')} onChange={onFile} disabled={uploading} className="sr-only" />
            </label>
            {uploadError && (
              <p role="alert" className="mt-2 text-sm text-red-700">
                {uploadError}
              </p>
            )}
          </div>
          <p className="text-xs font-medium text-subtle">O elige una imagen existente:</p>
          <div role="radiogroup" aria-label="Imagen del plato" className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {images.map((src) => (
              <button
                key={src}
                type="button"
                role="radio"
                aria-checked={form.image === src}
                onClick={() => set('image')(form.image === src ? '' : src)}
                className={cn('relative aspect-square overflow-hidden rounded-md border-2 bg-mist', form.image === src ? 'border-ink' : 'border-transparent hover:border-line')}
              >
                <img src={src} alt={src.split('/').pop()} className="size-full object-cover" />
                {form.image === src && (
                  <span className="absolute right-1 top-1 rounded-full bg-ink p-0.5 text-primary-foreground">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                )}
              </button>
            ))}
          </div>
        </Section>
      </div>

      <aside className="lg:sticky lg:top-0 lg:self-start">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-subtle">Vista previa en la carta</p>
        <DishPreview dish={form} />
      </aside>
    </div>
  )
}

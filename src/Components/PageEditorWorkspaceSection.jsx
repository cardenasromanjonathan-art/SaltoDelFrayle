'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Eye, FileText, GripVertical, ImagePlus, Images, Info, Monitor, Save, Upload } from 'lucide-react'
import { cn } from '../lib/utils'
import { BrandWordmark, OutlineButton, Panel, PrimaryButton, StatusBadge } from './AdminUiElements'
import { heroDraftDefaults, pageSections } from './AdminSampleData'

const fieldClass =
  'w-full rounded-md border border-line bg-surface px-5 py-4 text-[17px] text-body focus:border-ink focus:outline-none'

function currentTime() {
  return new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false })
}

function EditorField({ id, label, children }) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={id} className="text-[17px] font-semibold text-ink">
        {label}
      </label>
      {children}
    </div>
  )
}

function EditorSelect({ id, value, onChange, options }) {
  return (
    <div className="relative">
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={cn(fieldClass, 'appearance-none pr-12')}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 size-5 -translate-y-1/2 text-ink" />
    </div>
  )
}

function DraftPreviewCard({ draft }) {
  return (
    <Panel className="overflow-hidden">
      <div className="flex items-center justify-between bg-sand px-5 py-5">
        <h2 className="text-lg font-semibold text-ink">Vista previa · Borrador</h2>
        <Monitor aria-hidden="true" className="size-5 text-ink" strokeWidth={1.5} />
      </div>
      <div className="bg-surface">
        <div className="flex items-center justify-between px-12 py-5">
          <BrandWordmark compact />
          <ul className="flex gap-4 text-[11px] text-ink">
            <li>Nosotros</li>
            <li>Carta</li>
            <li>Reservas</li>
          </ul>
        </div>
        <div className="grid grid-cols-2">
          <div className="flex flex-col px-6 py-8">
            <p className="text-[9px] text-ink">{draft.eyebrow}</p>
            <p className="mt-4 font-serif text-4xl leading-[1.05] text-ink text-pretty">{draft.title}</p>
            <p className="mt-4 text-[10px] leading-relaxed text-subtle">{draft.subtitle}</p>
            <span className="mt-4 inline-flex w-fit items-center gap-1 bg-ink px-3 py-2 text-[9px] text-primary-foreground">
              {draft.primaryLabel}
              <ArrowUpRight aria-hidden="true" className="size-2.5" />
            </span>
            <p className="mt-5 font-serif text-base italic text-subtle">Sea parte de la Leyenda</p>
          </div>
          <img src="/images/salto-del-fraile-hero.png" alt={draft.imageAlt} className="h-full min-h-72 w-full object-cover" />
        </div>
        <div className="flex justify-between bg-mist px-5 py-5 text-[11px] text-ink">
          <span>Abierto todos los días</span>
          <span>Frente al mar</span>
          <span>Más de 10 personas</span>
        </div>
      </div>
      <p className="border-t border-line px-2 py-1 text-sm text-subtle">Representación compacta · No es la versión pública</p>
    </Panel>
  )
}

function PublicationCard({ savedAt, publishedAt, hasPendingDraft, onPublish }) {
  const [reviewed, setReviewed] = useState(false)

  return (
    <Panel className="p-8">
      <h2 className="text-2xl font-semibold text-ink">Publicación</h2>
      <div className="mt-7 flex items-center justify-between gap-4">
        <p className="text-lg text-ink">Versión pública</p>
        <StatusBadge tone="published">Publicado</StatusBadge>
      </div>
      <p className="mt-5 text-subtle">Última publicación: {publishedAt}</p>

      <div className="mt-6 border-t border-line pt-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-lg text-ink">Versión de trabajo</p>
          {hasPendingDraft ? (
            <StatusBadge tone="draft">Borrador</StatusBadge>
          ) : (
            <StatusBadge tone="neutral">Sin cambios</StatusBadge>
          )}
        </div>
        <p className="mt-5 text-subtle">Guardado: hoy, {savedAt} · Administrador</p>

        <label className="mt-6 flex items-start gap-4 text-ink">
          <input
            type="checkbox"
            checked={reviewed}
            disabled={!hasPendingDraft}
            onChange={(e) => setReviewed(e.target.checked)}
            className="mt-0.5 size-6 shrink-0 accent-ink"
          />
          <span>He revisado textos, enlaces e imagen y deseo reemplazar la versión pública.</span>
        </label>

        <OutlineButton
          icon={Upload}
          disabled={!reviewed || !hasPendingDraft}
          onClick={() => {
            onPublish()
            setReviewed(false)
          }}
          className="mt-6 enabled:border-ink enabled:bg-ink enabled:text-primary-foreground enabled:hover:bg-ink/90"
        >
          Publicar cambios
        </OutlineButton>
        <p className="mt-6 text-[15px] text-subtle">Disponible al confirmar la revisión. Guardar borrador nunca publica.</p>
      </div>
    </Panel>
  )
}

function LinkedResourcesCard({ onManageMenu }) {
  return (
    <Panel className="p-8">
      <h2 className="text-2xl font-semibold text-ink">Recursos vinculados</h2>
      <div className="mt-7 flex gap-4">
        <FileText aria-hidden="true" className="size-6 shrink-0 text-ink" strokeWidth={1.5} />
        <div>
          <p className="text-lg font-semibold text-ink">Carta oficial 2026 · PDF</p>
          <p className="mt-2 text-subtle">CARTA-SALTO-DEL-FRAILE-2026.pdf</p>
        </div>
      </div>
      <p className="mt-5 text-subtle">El archivo todavía no está disponible en esta maqueta.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="/contacto"
          className="inline-flex items-center gap-2.5 rounded-md border border-line bg-surface px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-sand/50"
        >
          <ArrowUpRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
          Consultar por la carta
        </a>
        <OutlineButton onClick={onManageMenu}>Gestionar carta</OutlineButton>
      </div>
    </Panel>
  )
}

export default function PageEditorWorkspaceSection({ pageTitle = 'Inicio', onDraftSaved, onPublished, onNavigate }) {
  const [activeSection, setActiveSection] = useState(pageSections[0])
  const [draft, setDraft] = useState(heroDraftDefaults)
  const [savedAt, setSavedAt] = useState('09:40')
  const [publishedAt, setPublishedAt] = useState('26 oct 2026 · 4:20 pm')
  const [hasPendingDraft, setHasPendingDraft] = useState(true)
  const [isDirty, setIsDirty] = useState(false)

  const updateField = (field) => (event) => {
    setDraft((prev) => ({ ...prev, [field]: event.target ? event.target.value : event }))
    setIsDirty(true)
  }

  const saveDraft = () => {
    setSavedAt(currentTime())
    setHasPendingDraft(true)
    setIsDirty(false)
    onDraftSaved?.()
  }

  const publish = () => {
    setPublishedAt(`hoy · ${currentTime()}`)
    setHasPendingDraft(false)
    onPublished?.()
  }

  const scrollToPreview = () => {
    document.getElementById('draft-preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Editar página: {pageTitle}</h1>
          <p className="mt-3 text-lg text-subtle">
            Contenidos del sitio / {pageTitle} · Editando el borrador, no la versión pública.
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          <OutlineButton icon={Eye} onClick={scrollToPreview}>
            Vista previa
          </OutlineButton>
          <PrimaryButton icon={Save} onClick={saveDraft}>
            Guardar borrador
          </PrimaryButton>
        </div>
      </div>

      <div role="status" className="flex items-start gap-4 rounded-md bg-amber-soft px-5 py-5 text-[17px] text-amber-ink">
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} />
        <p>
          {isDirty
            ? 'Tienes cambios sin guardar. La versión pública sigue visible sin cambios.'
            : hasPendingDraft
              ? `Borrador guardado a las ${savedAt}. La versión pública sigue visible sin cambios. Publicar requiere una revisión explícita.`
              : `Cambios publicados (${publishedAt}). No hay borradores pendientes.`}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] 2xl:grid-cols-[15rem_minmax(0,1.25fr)_minmax(0,1fr)]">
        <aside aria-labelledby="sections-heading">
          <h2 id="sections-heading" className="text-[15px] font-semibold uppercase text-subtle">
            Secciones · {pageSections.length}
          </h2>
          <ul className="mt-6 flex flex-col gap-4">
            {pageSections.map((section) => {
              const isActive = section === activeSection
              return (
                <li key={section}>
                  <button
                    type="button"
                    onClick={() => setActiveSection(section)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'flex w-full items-center gap-4 rounded-md px-4 py-4 text-left text-[17px] text-ink transition-colors',
                      isActive ? 'bg-mist font-semibold' : 'bg-sand/50 hover:bg-sand',
                    )}
                  >
                    <GripVertical aria-hidden="true" className="size-4 shrink-0" />
                    <span className="flex-1">{section}</span>
                    {isActive && <span aria-hidden="true" className="size-1.5 bg-ink" />}
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="mt-6 border-t border-line pt-6">
            <OutlineButton icon={Images} onClick={() => onNavigate('media')}>
              Multimedia
            </OutlineButton>
            <p className="mt-6 text-[15px] leading-relaxed text-subtle">Textos, imágenes y documentos del sitio.</p>
          </div>
        </aside>

        <Panel className="h-fit p-8">
          <h2 className="text-2xl font-semibold text-ink">{activeSection}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <StatusBadge tone="published">Visible en {pageTitle}</StatusBadge>
            {hasPendingDraft && <StatusBadge tone="draft">Borrador</StatusBadge>}
          </div>

          {activeSection === pageSections[0] ? (
            <form className="mt-8 flex flex-col gap-9" onSubmit={(e) => { e.preventDefault(); saveDraft() }}>
              <EditorField id="eyebrow" label="Antetítulo">
                <input id="eyebrow" value={draft.eyebrow} onChange={updateField('eyebrow')} className={fieldClass} />
              </EditorField>
              <EditorField id="title" label="Título principal">
                <textarea id="title" rows={3} value={draft.title} onChange={updateField('title')} className={cn(fieldClass, 'resize-none')} />
              </EditorField>
              <EditorField id="subtitle" label="Bajada">
                <textarea id="subtitle" rows={3} value={draft.subtitle} onChange={updateField('subtitle')} className={cn(fieldClass, 'resize-none leading-relaxed')} />
              </EditorField>

              <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2">
                <EditorField id="primary-label" label="Botón principal">
                  <input id="primary-label" value={draft.primaryLabel} onChange={updateField('primaryLabel')} className={fieldClass} />
                </EditorField>
                <EditorField id="primary-target" label="Destino">
                  <EditorSelect
                    id="primary-target"
                    value={draft.primaryTarget}
                    onChange={updateField('primaryTarget')}
                    options={['Carta oficial · PDF', '#carta', '/promociones', '/reservaciones']}
                  />
                </EditorField>
                <EditorField id="secondary-label" label="Botón secundario">
                  <input id="secondary-label" value={draft.secondaryLabel} onChange={updateField('secondaryLabel')} className={fieldClass} />
                </EditorField>
                <EditorField id="secondary-target" label="Destino">
                  <EditorSelect
                    id="secondary-target"
                    value={draft.secondaryTarget}
                    onChange={updateField('secondaryTarget')}
                    options={['#ubicacion', '/contacto', '/reservaciones', '/leyenda']}
                  />
                </EditorField>
              </div>

              <div className="flex flex-col gap-6 border-t border-line pt-9">
                <p className="text-[17px] font-semibold text-ink">Imagen actual</p>
                <img
                  src="/images/salto-del-fraile-hero.png"
                  alt={draft.imageAlt}
                  className="aspect-[2.5/1] w-full rounded object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-subtle">{draft.imageCaption}</p>
                  <OutlineButton icon={ImagePlus} onClick={() => onNavigate('media')}>
                    Cambiar imagen
                  </OutlineButton>
                </div>
              </div>

              <EditorField id="image-alt" label="Texto alternativo">
                <input id="image-alt" value={draft.imageAlt} onChange={updateField('imageAlt')} className={fieldClass} />
              </EditorField>
            </form>
          ) : (
            <p className="mt-8 rounded-md bg-sand/50 px-5 py-8 text-subtle">
              Selecciona “Hero / bienvenida” para editar sus campos. La sección {activeSection} usa los contenidos publicados actualmente.
            </p>
          )}
        </Panel>

        <div className="flex flex-col gap-8 lg:col-span-2 lg:grid lg:grid-cols-2 2xl:col-span-1 2xl:flex">
          <div id="draft-preview" className="scroll-mt-28 lg:col-span-2 2xl:col-span-1">
            <DraftPreviewCard draft={draft} />
          </div>
          <PublicationCard savedAt={savedAt} publishedAt={publishedAt} hasPendingDraft={hasPendingDraft} onPublish={publish} />
          <LinkedResourcesCard onManageMenu={() => onNavigate('media')} />
        </div>
      </div>
    </div>
  )
}

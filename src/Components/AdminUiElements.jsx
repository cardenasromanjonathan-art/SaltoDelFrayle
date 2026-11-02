import { ChevronDown, Info, Search } from 'lucide-react'
import { cn } from '../lib/utils'

const badgeTones = {
  published: 'bg-mist text-ink',
  draft: 'bg-amber-soft text-amber-ink',
  neutral: 'bg-sand/70 text-subtle',
  danger: 'bg-wine/10 text-wine',
}

export function StatusBadge({ tone = 'neutral', children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded px-2.5 py-1 text-sm',
        badgeTones[tone],
        className,
      )}
    >
      <span aria-hidden="true" className="size-1 rounded-full bg-current" />
      {children}
    </span>
  )
}

export const contentStatusMeta = {
  published: { label: 'Publicado', tone: 'published' },
  'published-draft': { label: 'Publicado + borrador', tone: 'draft' },
  draft: { label: 'Borrador', tone: 'draft' },
  archived: { label: 'Archivado', tone: 'neutral' },
}

export function Panel({ as: Tag = 'section', className, children, ...props }) {
  return (
    <Tag className={cn('rounded-lg border border-line bg-surface', className)} {...props}>
      {children}
    </Tag>
  )
}

export function InfoNotice({ tone = 'mist', icon: Icon = Info, className, children }) {
  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 rounded-md px-5 py-4 text-[15px] leading-relaxed',
        tone === 'mist' && 'bg-mist text-ink',
        tone === 'amber' && 'bg-amber-soft text-amber-ink',
        className,
      )}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} />
      <p>{children}</p>
    </div>
  )
}

export function PrimaryButton({ icon: Icon, className, children, ...props }) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center justify-center gap-2.5 rounded-md bg-ink px-5 py-3 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-sand disabled:text-subtle/70',
        className,
      )}
      {...props}
    >
      {Icon && <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />}
      {children}
    </button>
  )
}

export function OutlineButton({ icon: Icon, className, children, ...props }) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center justify-center gap-2.5 rounded-md border border-line bg-surface px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-sand/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-sand disabled:text-subtle/70',
        className,
      )}
      {...props}
    >
      {Icon && <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />}
      {children}
    </button>
  )
}

export function SearchField({ label, placeholder, value, onChange, className }) {
  return (
    <label className={cn('relative flex items-center', className)}>
      <span className="sr-only">{label}</span>
      <Search aria-hidden="true" className="pointer-events-none absolute left-4 size-5 text-ink" strokeWidth={1.75} />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-12 w-full rounded-md border border-line bg-surface pl-12 pr-4 text-[15px] text-body placeholder:text-subtle focus:border-ink focus:outline-none"
      />
    </label>
  )
}

export function FilterSelect({ label, value, onChange, options, className }) {
  return (
    <label className={cn('relative flex items-center', className)}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full appearance-none rounded-md border border-line bg-surface pl-4 pr-11 text-[15px] text-subtle focus:border-ink focus:outline-none"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 size-4 text-ink" strokeWidth={2} />
    </label>
  )
}

export function BrandWordmark({ className, compact = false }) {
  return (
    <div className={cn('flex flex-col items-center leading-none text-[#111]', className)} aria-label="El Salto del Fraile Restaurant">
      <span className={cn('font-serif italic', compact ? 'text-lg' : 'text-3xl')}>El Salto</span>
      <span className={cn('-mt-1 font-serif italic', compact ? 'text-lg' : 'text-3xl')}>del Fraile</span>
      <span className={cn('mt-1 self-end font-serif font-medium tracking-[0.2em]', compact ? 'text-[6px]' : 'text-[10px]')}>
        RESTAURANT
      </span>
    </div>
  )
}

export function SampleDataBadge() {
  return (
    <span className="hidden items-center gap-1.5 rounded bg-sand/70 px-3 py-1 text-sm text-subtle sm:inline-flex">
      <span aria-hidden="true" className="size-1 rounded-full bg-current" />
      Datos de ejemplo
    </span>
  )
}

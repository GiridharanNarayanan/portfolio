import type { CareerLayer } from '../../../types/About.types'

export interface CareerLogProps {
  /** Career layers, newest first */
  layers: CareerLayer[]
  /** Date used for the current layer's length (defaults to today) */
  now?: Date
}

/** Months between a YYYY-MM date and an end date */
function monthsBetween(start: string, end: Date): number {
  const [y, m] = start.split('-').map(Number)
  return (end.getFullYear() - y) * 12 + (end.getMonth() + 1 - m)
}

function toDate(yyyyMm: string): Date {
  const [y, m] = yyyyMm.split('-').map(Number)
  return new Date(y, m - 1, 1)
}

interface Meter {
  /** Completed years, one █ each */
  full: number
  /** Whether a blinking █ follows for the year in progress */
  growing: boolean
  label: string
}

/** One block per year. The current layer ends with a blinking block for the year in progress. */
function meterFor(layer: CareerLayer, now: Date): Meter {
  const months = monthsBetween(layer.start, layer.end ? toDate(layer.end) : now)
  const years = Math.max(months, 0) / 12
  if (layer.end) {
    const full = Math.max(Math.round(years), 1)
    return { full, growing: false, label: `${full}y` }
  }
  return { full: Math.floor(years), growing: true, label: `${years.toFixed(1)}y` }
}

/**
 * CareerLog
 * The career as `git log`: newest first, a block per year, role as a git tag.
 */
export function CareerLog({ layers, now = new Date() }: CareerLogProps) {
  const meters = layers.map((l) => meterFor(l, now))
  const track = Math.max(...meters.map((m) => m.full + (m.growing ? 1 : 0)))

  return (
    <ol className="pl-3" data-testid="career-log">
      {layers.map((layer, i) => {
        const meter = meters[i]
        const isLast = i === layers.length - 1
        const empty = track - meter.full - (meter.growing ? 1 : 0)
        const startYear = layer.start.slice(0, 4)
        const endYear = layer.end ? layer.end.slice(0, 4) : 'now'
        const names = layer.products.map((p) => p.name)
        const logos = layer.products.filter((p) => p.logo)

        return (
          <li
            key={layer.title}
            className={`relative ml-1.5 pl-6 pb-5 border-l-2 ${
              isLast ? 'border-transparent' : 'border-terminal-accent-secondary'
            }`}
          >
            <span
              className="absolute -left-2 -top-1 w-3.5 text-center font-bold text-terminal-accent bg-terminal-bg"
              aria-hidden="true"
            >
              *
            </span>

            <div className="text-xs text-terminal-muted mb-1.5">
              {startYear} – {endYear}{' '}
              <span className="font-bold text-terminal-accent">
                ({!layer.end && 'HEAD → now, '}
                <span className="text-terminal-accent-secondary">tag: {layer.role}</span>)
              </span>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-3.5 gap-y-1.5">
              <span
                className="text-sm whitespace-pre shrink-0 text-terminal-accent"
                style={{ width: `${track + 5}ch` }}
                aria-label={`${meter.label} in this role`}
              >
                <span aria-hidden="true">
                  {'█'.repeat(meter.full)}
                  {meter.growing && <span className="animate-blink">█</span>}
                  <span className="opacity-40">{'░'.repeat(Math.max(empty, 0))}</span>
                </span>
                <span className="ml-2 text-[11px] text-terminal-muted" aria-hidden="true">
                  {meter.label}
                </span>
              </span>

              <span className="flex gap-1.5 w-[54px] shrink-0">
                {logos.map((p) => (
                  <img key={p.name} src={p.logo} alt={p.name} title={p.name} className="w-6 h-6" />
                ))}
              </span>

              <span className="basis-full sm:basis-auto">
                <span className="block font-bold text-sm text-terminal-text">{layer.title}</span>
                <span className="block text-xs text-terminal-muted mt-0.5">{names.join(' · ')}</span>
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

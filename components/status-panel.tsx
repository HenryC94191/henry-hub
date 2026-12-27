import { BASE_LOCATION, MAX_BRAINROTS } from '@/hooks/use-henry-hub'

type StatusPanelProps = {
  stolen: string[]
  cooldownRemaining: number
}

export function StatusPanel({ stolen, cooldownRemaining }: StatusPanelProps) {
  const slots = Array.from({ length: MAX_BRAINROTS }, (_, i) => stolen[i] ?? null)

  return (
    <section aria-labelledby="status-title" className="sticker flex flex-col gap-4 rounded-lg bg-card p-6 text-card-foreground">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="status-title" className="text-xl font-extrabold">
          Estado
        </h2>
        <p className="font-mono text-sm">
          {stolen.length}/{MAX_BRAINROTS} robados
        </p>
      </div>

      <ul className="grid grid-cols-5 gap-2" aria-label="Inventario de brainrots">
        {slots.map((item, i) => (
          <li
            key={i}
            className={`flex aspect-square items-center justify-center rounded-md border-2 border-border font-mono text-xs ${
              item ? 'animate-pop-in bg-primary text-primary-foreground' : 'border-dashed bg-muted text-muted-foreground'
            }`}
          >
            {item ? item.replace('Brainrot ', 'B') : <span className="sr-only">Vacío</span>}
          </li>
        ))}
      </ul>

      <dl className="flex flex-col gap-2 font-mono text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Base</dt>
          <dd>({BASE_LOCATION.join(', ')})</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Próximo teleport</dt>
          <dd>{cooldownRemaining > 0 ? `${cooldownRemaining}s` : 'Disponible'}</dd>
        </div>
      </dl>
    </section>
  )
}

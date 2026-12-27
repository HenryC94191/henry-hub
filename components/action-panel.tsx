import { TELEPORT_COOLDOWN_SECONDS } from '@/hooks/use-henry-hub'

type ActionPanelProps = {
  canSteal: boolean
  cooldownRemaining: number
  onSteal: () => void
  onTeleport: () => void
  onReset: () => void
}

export function ActionPanel({ canSteal, cooldownRemaining, onSteal, onTeleport, onReset }: ActionPanelProps) {
  const cooling = cooldownRemaining > 0
  const progress = cooling ? (cooldownRemaining / TELEPORT_COOLDOWN_SECONDS) * 100 : 0

  return (
    <section aria-labelledby="actions-title" className="flex flex-col gap-4">
      <h2 id="actions-title" className="sr-only">
        Acciones
      </h2>
      <button
        type="button"
        onClick={onSteal}
        className="sticker sticker-press flex flex-col items-start gap-1 rounded-lg bg-primary px-6 py-5 text-left text-primary-foreground"
      >
        <span className="text-3xl font-extrabold">Robar brainrot</span>
        <span className="text-sm opacity-90">{canSteal ? 'Agarra uno al azar' : 'Inventario lleno'}</span>
      </button>

      <button
        type="button"
        onClick={onTeleport}
        aria-describedby="teleport-status"
        className="sticker sticker-press relative flex flex-col items-start gap-1 overflow-hidden rounded-lg bg-accent px-6 py-5 text-left text-accent-foreground"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 bg-foreground/15 transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
        <span className="relative text-3xl font-extrabold">Teletransportarse a base</span>
        <span id="teleport-status" className="relative font-mono text-sm">
          {cooling ? `Cooldown: ${cooldownRemaining}s` : 'Listo para saltar'}
        </span>
      </button>

      <button
        type="button"
        onClick={onReset}
        className="self-start rounded-lg px-2 py-1 font-mono text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        Salir y reiniciar
      </button>
    </section>
  )
}

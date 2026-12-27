import type { LogEntry } from '@/hooks/use-henry-hub'

const toneStyles: Record<LogEntry['tone'], string> = {
  success: 'bg-primary',
  warning: 'bg-foreground',
  info: 'bg-accent',
}

export function EventLog({ entries }: { entries: LogEntry[] }) {
  return (
    <section aria-labelledby="log-title" className="sticker flex h-full flex-col gap-4 rounded-lg bg-card p-6 text-card-foreground">
      <h2 id="log-title" className="text-xl font-extrabold">
        Registro
      </h2>
      <ol aria-live="polite" className="flex max-h-[28rem] flex-col gap-3 overflow-y-auto">
        {entries.map((entry) => (
          <li key={entry.id} className="animate-pop-in flex items-start gap-3 font-mono text-sm leading-relaxed">
            <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-full ${toneStyles[entry.tone]}`} />
            <span>{entry.message}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

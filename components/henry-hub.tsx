'use client'

import { useHenryHub } from '@/hooks/use-henry-hub'
import { ActionPanel } from './action-panel'
import { StatusPanel } from './status-panel'
import { EventLog } from './event-log'

export function HenryHub() {
  const { stolen, cooldownRemaining, log, stealBrainrot, teleportToBase, reset } = useHenryHub()

  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col gap-8 px-4 py-10 md:py-16">
      <header className="flex flex-col gap-3">
        <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">Roba · Escapa · Repite</p>
        <h1 className="text-balance text-6xl font-extrabold leading-none tracking-tight md:text-8xl">
          HENRY <span className="sticker inline-block -rotate-2 rounded-lg bg-primary px-3 text-primary-foreground">HUB</span>
        </h1>
        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Roba brainrots y teletranspórtate a tu base antes de que te atrapen.
        </p>
      </header>

      <div className="flex flex-col gap-6 md:flex-row">
        <div className="flex flex-col gap-6 md:w-1/2">
          <ActionPanel
            canSteal={stolen.length < 10}
            cooldownRemaining={cooldownRemaining}
            onSteal={stealBrainrot}
            onTeleport={teleportToBase}
            onReset={reset}
          />
          <StatusPanel stolen={stolen} cooldownRemaining={cooldownRemaining} />
        </div>
        <div className="md:w-1/2">
          <EventLog entries={log} />
        </div>
      </div>
    </main>
  )
}

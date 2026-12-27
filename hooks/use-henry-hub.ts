'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export const MAX_BRAINROTS = 10
export const TELEPORT_COOLDOWN_SECONDS = 30
export const BASE_LOCATION = [100, 200, 300] as const

const BRAINROT_ITEMS = [
  'Brainrot 1',
  'Brainrot 2',
  'Brainrot 3',
  'Brainrot 4',
  'Brainrot 5',
  'Brainrot 6',
]

export type LogTone = 'success' | 'warning' | 'info'

export type LogEntry = {
  id: number
  message: string
  tone: LogTone
}

export function useHenryHub() {
  const [stolen, setStolen] = useState<string[]>([])
  const [lastTeleport, setLastTeleport] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [log, setLog] = useState<LogEntry[]>([
    { id: 0, message: '¡Bienvenido al HENRY HUB! Roba brainrots y teletranspórtate a tu base.', tone: 'info' },
  ])
  const nextId = useRef(1)

  const cooldownRemaining =
    lastTeleport === null
      ? 0
      : Math.max(0, TELEPORT_COOLDOWN_SECONDS - Math.floor((now - lastTeleport) / 1000))

  useEffect(() => {
    if (cooldownRemaining === 0) return
    const timer = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(timer)
  }, [cooldownRemaining])

  const addLog = useCallback((message: string, tone: LogTone) => {
    const id = nextId.current++
    setLog((entries) => [{ id, message, tone }, ...entries].slice(0, 30))
  }, [])

  const stealBrainrot = useCallback(() => {
    if (stolen.length >= MAX_BRAINROTS) {
      addLog('¡Ya tienes suficientes brainrots!', 'warning')
      return
    }
    const brainrot = BRAINROT_ITEMS[Math.floor(Math.random() * BRAINROT_ITEMS.length)]
    setStolen((items) => [...items, brainrot])
    addLog(`¡Has robado un ${brainrot}! Total: ${stolen.length + 1}`, 'success')
  }, [stolen.length, addLog])

  const teleportToBase = useCallback(() => {
    const current = Date.now()
    if (cooldownRemaining > 0) {
      addLog(`¡Teleport en cooldown! Espera ${cooldownRemaining} segundos`, 'warning')
      return
    }
    setLastTeleport(current)
    setNow(current)
    addLog(`¡Teletransportando a tu base en (${BASE_LOCATION.join(', ')})!`, 'info')
  }, [cooldownRemaining, addLog])

  const reset = useCallback(() => {
    setStolen([])
    setLastTeleport(null)
    addLog('¡Hasta luego, Henry! Partida reiniciada.', 'info')
  }, [addLog])

  return { stolen, cooldownRemaining, log, stealBrainrot, teleportToBase, reset }
}

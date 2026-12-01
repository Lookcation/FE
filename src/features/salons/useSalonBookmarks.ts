import { useSyncExternalStore } from 'react'

const storageKey = 'lookcation:bookmarks:salons'
const listeners = new Set<() => void>()
let lastStored: string | null | undefined
let savedIds = new Set<string>()

function parseIds(raw: string | null): Set<string> {
  if (!raw) return new Set()
  try {
    const value: unknown = JSON.parse(raw)
    if (Array.isArray(value)) {
      return new Set(value.filter((id): id is string => typeof id === 'string' && id.length > 0))
    }
  } catch {
    // Invalid storage is treated as an empty bookmark list.
  }
  return new Set()
}

function readStorage() {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (raw !== lastStored) {
      savedIds = parseIds(raw)
      lastStored = raw
    }
  } catch {
    // Keep bookmarks in memory while browser storage is unavailable.
    lastStored ??= null
  }
  return savedIds
}

function getSavedIds() {
  return lastStored === undefined ? readStorage() : savedIds
}

function notify() {
  listeners.forEach(listener => listener())
}

function syncFromStorage() {
  readStorage()
  notify()
}

function onStorage(event: StorageEvent) {
  if (event.key === storageKey || event.key === null) syncFromStorage()
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', syncFromStorage)
    readStorage()
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', syncFromStorage)
    }
  }
}

function toggle(id: string) {
  readStorage()
  const next = new Set([id, ...savedIds])
  if (savedIds.has(id)) next.delete(id)
  savedIds = next
  const raw = JSON.stringify([...savedIds])
  try {
    window.localStorage.setItem(storageKey, raw)
    lastStored = raw
  } catch {
    // A blocked write still updates all bookmark controls in the current page.
  }
  notify()
}

export function useSavedSalonIds(): ReadonlySet<string> {
  return useSyncExternalStore(subscribe, getSavedIds)
}

export function useSalonBookmark(id: string) {
  const saved = useSyncExternalStore(subscribe, () => getSavedIds().has(id))
  return { saved, toggle: () => toggle(id) }
}

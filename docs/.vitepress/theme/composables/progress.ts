import { onMounted, ref } from 'vue'

const STORAGE_KEY = 'stacknotes:read'
const LEGACY_KEY = 'stacknotes:visited'
const MOVED: [string, string][] = [
  ['/ai/', '/artificial-intelligence/'],
  ['/oop/', '/object-oriented-programming/']
]

function migrate(path: string): string {
  for (const [from, to] of MOVED) if (path.startsWith(from)) return to + path.slice(from.length)
  return path
}

const read = ref<Set<string>>(new Set())
let loaded = false

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    window.localStorage.removeItem(LEGACY_KEY)
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const stored = JSON.parse(raw) as string[]
    const paths = stored.map(migrate)
    read.value = new Set(paths)
    if (paths.some((path, i) => path !== stored[i])) save()
  } catch {}
}

function save() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...read.value]))
  } catch {}
}

const BASE = import.meta.env.BASE_URL

export function progressKey(path: string): string {
  const local = BASE !== '/' && path.startsWith(BASE) ? path.slice(BASE.length - 1) : path
  return local.replace(/\.html$/, '').replace(/\/index$/, '/')
}

export function useProgress() {
  onMounted(load)

  function isRead(path: string): boolean {
    return read.value.has(progressKey(path))
  }

  function setRead(path: string, value: boolean) {
    load()
    const key = progressKey(path)
    if (read.value.has(key) === value) return
    const next = new Set(read.value)
    value ? next.add(key) : next.delete(key)
    read.value = next
    save()
  }

  function toggleRead(path: string) {
    setRead(path, !isRead(path))
  }

  return { read, isRead, setRead, toggleRead }
}

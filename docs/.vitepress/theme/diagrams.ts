import { defineAsyncComponent, type App, type Component } from 'vue'

const loaders = import.meta.glob<{ default: Component }>('./components/diagrams/*.vue')

export const diagramCount = Object.keys(loaders).length

export function registerDiagrams(app: App) {
  for (const [path, load] of Object.entries(loaders)) {
    const name = path.slice(path.lastIndexOf('/') + 1, -'.vue'.length)
    app.component(name, defineAsyncComponent(load))
  }
}

/// <reference types="vite/client" />
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import ChapterTopics from './components/ChapterTopics.vue'
import CourseChapters from './components/CourseChapters.vue'
import DiagramFrame from './components/DiagramFrame.vue'
import { registerDiagrams } from './diagrams'

import './styles/tokens.css'
import './styles/vitepress.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/diagrams.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ChapterTopics', ChapterTopics)
    app.component('CourseChapters', CourseChapters)
    app.component('DiagramFrame', DiagramFrame)
    registerDiagrams(app)
  }
} satisfies Theme

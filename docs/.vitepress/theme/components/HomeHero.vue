<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { courses, topicCount } from '../../courses'
import { OPEN_GLOBE_EVENT } from '../composables/globe'
import { prefersReducedMotion } from '../composables/motion'
import { GLOBE_HASH, useResumeAction } from '../composables/resume'
import { diagramCount } from '../diagrams'
import GlobeDial from './GlobeDial.vue'
import HeroScene, { type GlobeLayout } from './HeroScene.vue'
import KnowledgeLibrary from './KnowledgeLibrary.vue'

const action = useResumeAction()

const hero = ref<HTMLElement>()
const visual = ref<HTMLDivElement>()
const layout = ref<GlobeLayout>({ width: 0, height: 0, x: 0, y: 0, size: 0 })
const scene = ref<InstanceType<typeof HeroScene>>()
const library = ref(false)
const settling = ref(false)
const openedByKeyboard = ref(false)
const startCourse = ref<string>()
let resizeObserver: ResizeObserver | undefined
let quietUntil = 0
let touchStart: number | null = null

function measure() {
  if (!hero.value || !visual.value) return
  const h = hero.value.getBoundingClientRect()
  const v = visual.value.getBoundingClientRect()
  layout.value = {
    width: Math.round(h.width),
    height: Math.round(h.height),
    x: Math.round(v.left - h.left + v.width / 2),
    y: Math.round(v.top - h.top + v.height / 2),
    size: Math.round(
      h.width >= 1024
        ? Math.min(v.width * 0.72, v.height * 0.72)
        : Math.min(v.width * 0.72, v.height * 0.86, v.width - 84, v.height - 84)
    )
  }
}

const stats = [
  { value: courses.length, label: 'eğitim' },
  { value: courses.reduce((n, c) => n + c.chapters.length, 0), label: 'bölüm' },
  { value: courses.reduce((n, c) => n + topicCount(c), 0), label: 'konu' },
  { value: diagramCount, label: 'şekil' }
]

function openLibrary(event?: Event, course?: string) {
  if (library.value || Date.now() < quietUntil) return
  openedByKeyboard.value =
    event instanceof KeyboardEvent || (event instanceof MouseEvent && event.type === 'click' && event.detail === 0)
  startCourse.value = course
  library.value = true
  scene.value?.dive(true)
}

async function onLibraryClosing() {
  quietUntil = Date.now() + 2100
  settling.value = true
  if (location.hash === GLOBE_HASH) history.replaceState(history.state, '', location.pathname + location.search)
  if (!prefersReducedMotion()) await new Promise((resolve) => setTimeout(resolve, 250))
  await (scene.value?.dive(false) ?? Promise.resolve())
  settling.value = false
}

function onLibraryClosed() {
  library.value = false
}

const OVERLAYS = '.VPLocalSearchBox, .DocSearch-Modal, .VPNavScreen, .sn-sheet, [role="dialog"]'

function overlayActive(event: Event) {
  if (document.querySelector('.VPLocalSearchBox, .DocSearch-Modal, .sn-sheet')) return true
  return event.target instanceof Element && event.target.closest(OVERLAYS) !== null
}

function onWheel(event: WheelEvent) {
  if (event.deltaY > 8 && !overlayActive(event)) openLibrary()
}

function onTouchStart(event: TouchEvent) {
  touchStart = overlayActive(event) ? null : (event.touches[0]?.clientY ?? null)
}

function onTouchMove(event: TouchEvent) {
  if (touchStart === null || library.value) return
  if (touchStart - (event.touches[0]?.clientY ?? touchStart) > 50) {
    touchStart = null
    openLibrary()
  }
}

function onKeydown(event: KeyboardEvent) {
  if (library.value || event.metaKey || event.ctrlKey || event.altKey) return
  const target = event.target as HTMLElement | null
  if (overlayActive(event) || target?.closest('input, textarea, [contenteditable]')) return
  if (['ArrowDown', 'PageDown', ' '].includes(event.key)) {
    event.preventDefault()
    openLibrary(event)
  }
}

function onGlobeEvent() {
  openLibrary()
}

onMounted(() => {
  measure()
  resizeObserver = new ResizeObserver(measure)
  if (hero.value) resizeObserver.observe(hero.value)
  if (visual.value) resizeObserver.observe(visual.value)
  document.documentElement.classList.add('sn-home')
  window.addEventListener('wheel', onWheel, { passive: true })
  window.addEventListener('touchstart', onTouchStart, { passive: true })
  window.addEventListener('touchmove', onTouchMove, { passive: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener(OPEN_GLOBE_EVENT, onGlobeEvent)
  if (location.hash === GLOBE_HASH) setTimeout(onGlobeEvent, 300)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  document.documentElement.classList.remove('sn-home')
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('touchstart', onTouchStart)
  window.removeEventListener('touchmove', onTouchMove)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener(OPEN_GLOBE_EVENT, onGlobeEvent)
})
</script>

<template>
  <section
    ref="hero"
    class="sn-hero"
    :class="{ 'is-inside': library }"
    :style="{ '--sn-gx': `${layout.x}px`, '--sn-gy': `${layout.y}px`, '--sn-globe-size': `${layout.size}px` }"
    aria-labelledby="sn-hero-title"
  >
    <HeroScene ref="scene" :layout="layout" />

    <div class="sn-hero__inner">
      <div class="sn-hero__text">
        <p class="sn-hero__eyebrow">
          <span aria-hidden="true" />
          StackNotes · Bilgi küresi
        </p>
        <h1 id="sn-hero-title" class="sn-hero__title">
          <span class="sn-hero__line">Sıfırdan </span>
          <span class="sn-hero__line"><em>derinliğe.</em></span>
        </h1>
        <p class="sn-hero__lead">
          Programlama ve yapay zeka için adım adım eğitim notları.
          <span class="sn-hero__lead-more">Önce temel, sonra derinlik; her konu şekiller ve çalışan örneklerle.</span>
        </p>
        <div class="sn-hero__actions">
          <a v-if="action.started" class="sn-btn sn-btn--primary" :href="withBase(action.link)">
            {{ action.label }}
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </a>
          <button
            type="button"
            class="sn-btn"
            :class="action.started ? 'sn-btn--outline' : 'sn-btn--primary'"
            @click="openLibrary($event)"
          >
            {{ action.started ? 'Bilgi küresi' : 'Keşfe başlayın' }}
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </button>
        </div>
        <dl class="sn-hero__stats">
          <div v-for="s in stats" :key="s.label">
            <dt>{{ s.label }}</dt>
            <dd>{{ s.value }}</dd>
          </div>
        </dl>
      </div>

      <div ref="visual" class="sn-hero__visual" :class="{ 'is-diving': library || settling }">
        <button
          v-if="layout.size"
          type="button"
          class="sn-globe-hit"
          aria-label="Bilgi küresi: bütün eğitim notlarını açar"
          @click="openLibrary($event)"
        >
          <span class="sn-globe-hint">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v4M8 10v4M2 8h4M10 8h4" /></svg>
            Bilgi küresi
          </span>
        </button>
      </div>
    </div>

    <div v-if="layout.size" class="sn-orbit" :class="{ 'is-diving': library }">
      <GlobeDial :size="layout.size" :compact="layout.width < 1024" @open="(event, slug) => openLibrary(event, slug)" />
    </div>

    <KnowledgeLibrary
      v-if="library"
      :restore-focus="openedByKeyboard"
      :start-course="startCourse"
      @closing="onLibraryClosing"
      @closed="onLibraryClosed"
    />

    <button type="button" class="sn-hero__scroll" @click="openLibrary($event)">
      <span class="sn-hero__scroll-line" aria-hidden="true" />
      <span class="sn-hero__scroll-label">Keşfetmek için kaydırın</span>
    </button>
  </section>
</template>

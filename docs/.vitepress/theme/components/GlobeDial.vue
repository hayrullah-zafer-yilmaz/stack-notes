<script setup lang="ts">
import { computed } from 'vue'
import { courses, topicCount, topicLink, upcomingCourses } from '../../courses'
import { useProgress } from '../composables/progress'

const props = defineProps<{ size: number; compact: boolean }>()
const emit = defineEmits<{ open: [event: Event, slug: string] }>()

const { isRead } = useProgress()

const GAP = 3.4
const SOON_WEIGHT = 0.55

function point(angle: number, radius: number) {
  const t = (angle * Math.PI) / 180
  return { x: +(radius * Math.cos(t)).toFixed(2), y: +(radius * Math.sin(t)).toFixed(2) }
}

function arc(from: number, to: number, radius: number) {
  const a = point(from, radius)
  const b = point(to, radius)
  return `M ${a.x} ${a.y} A ${radius} ${radius} 0 ${to - from > 180 ? 1 : 0} 1 ${b.x} ${b.y}`
}

function reverseArc(from: number, to: number, radius: number) {
  const a = point(to, radius)
  const b = point(from, radius)
  return `M ${a.x} ${a.y} A ${radius} ${radius} 0 ${to - from > 180 ? 1 : 0} 0 ${b.x} ${b.y}`
}

function upper(text: string, lang?: string) {
  return text.toLocaleUpperCase(lang === 'en' ? 'en' : 'tr')
}

const geometry = computed(() => {
  const r = props.size / 2
  const ring = r + (props.compact ? 14 : Math.min(40, Math.max(24, r * 0.1)))
  const font = props.compact ? 8.5 : 10.5
  const label = ring + (props.compact ? 8 : 12)
  return { r, ring, font, label, box: Math.ceil(label + font * 2.2) }
})

const ticks = computed(() => {
  const { ring } = geometry.value
  let d = ''
  for (let angle = 0; angle < 360; angle += 3) {
    const major = angle % 15 === 0
    const a = point(angle, ring - (major ? 7 : 4.5))
    const b = point(angle, ring - 2.5)
    d += `M ${a.x} ${a.y} L ${b.x} ${b.y} `
  }
  return d
})

const segments = computed(() => {
  const { ring, label, font } = geometry.value
  const items = [
    ...courses.map((course) => ({ live: course, soon: undefined, weight: 1 })),
    ...upcomingCourses.map((course) => ({ live: undefined, soon: course, weight: SOON_WEIGHT }))
  ]
  const total = items.reduce((sum, item) => sum + item.weight, 0)
  const span = 360 - GAP * items.length
  let angle = -90 - (span * items[0].weight) / total / 2

  return items.map((item, index) => {
    const sweep = (span * item.weight) / total
    const from = angle
    const to = angle + sweep
    angle = to + GAP
    const mid = (from + to) / 2
    const bottom = Math.sin((mid * Math.PI) / 180) > 0.05
    const radius = bottom ? label + font * 0.72 : label
    const room = ((radius * sweep * Math.PI) / 180) * 0.86
    const fits = (text: string) => text.length * font * 0.86 <= room

    const course = item.live ?? item.soon!
    const title = upper(course.title, item.live?.titleLang)
    const topics = item.live ? topicCount(item.live) : 0
    let done = 0
    if (item.live) {
      for (const chapter of item.live.chapters) {
        for (const topic of chapter.topics) if (isRead(topicLink(item.live, chapter, topic.slug))) done += 1
      }
    }
    const tail = item.live ? `${topics} KONU` : 'YAKINDA'
    const options = [`${title} · ${tail}`, title, `${course.mark} · ${tail}`, course.mark]
    const ratio = topics ? done / topics : 0
    const head = from + sweep * ratio

    return {
      key: item.live?.slug ?? `soon-${course.mark}`,
      slug: item.live?.slug,
      id: `sn-dial-${index}`,
      title: course.title,
      topics,
      percent: Math.round(ratio * 100),
      text: options.find(fits) ?? course.mark,
      arc: arc(from, to, ring),
      fill: ratio > 0 ? arc(from, Math.max(head, from + 0.5), ring) : '',
      head: point(head, ring),
      edges: [from, to].map((a) => ({ a: point(a, ring - 6), b: point(a, ring + 6) })),
      guide: bottom ? reverseArc(from, to, radius) : arc(from, to, radius),
      delay: 500 + index * 110
    }
  })
})

function activate(event: Event, slug?: string) {
  if (slug) emit('open', event, slug)
}
</script>

<template>
  <svg
    class="sn-dial"
    :class="{ 'is-compact': compact }"
    :viewBox="`${-geometry.box} ${-geometry.box} ${geometry.box * 2} ${geometry.box * 2}`"
    :style="{ width: `${geometry.box * 2}px`, height: `${geometry.box * 2}px`, '--sn-dial-font': `${geometry.font}px` }"
  >
    <circle class="sn-dial__track" :r="geometry.ring" pathLength="1" />
    <path class="sn-dial__ticks" :d="ticks" />
    <circle class="sn-dial__comet" :r="geometry.ring" pathLength="1000" />
    <g
      v-for="seg in segments"
      :key="seg.key"
      class="sn-dial__seg"
      :class="seg.slug ? 'is-live' : 'is-soon'"
      :style="{ '--delay': `${seg.delay}ms` }"
      :role="seg.slug ? 'button' : 'img'"
      :tabindex="seg.slug ? 0 : undefined"
      :aria-label="
        seg.slug
          ? `${seg.title}, ${seg.topics} konu, yüzde ${seg.percent} okundu: bilgi küresinde aç`
          : `${seg.title}: yakında`
      "
      @click="activate($event, seg.slug)"
      @keydown.enter.prevent="activate($event, seg.slug)"
      @keydown.space.prevent="activate($event, seg.slug)"
    >
      <path class="sn-dial__hit" :d="seg.arc" />
      <path class="sn-dial__arc" :d="seg.arc" />
      <path v-if="seg.fill" class="sn-dial__fill" :d="seg.fill" />
      <line v-for="(e, i) in seg.edges" :key="i" class="sn-dial__edge" :x1="e.a.x" :y1="e.a.y" :x2="e.b.x" :y2="e.b.y" />
      <circle v-if="seg.slug" class="sn-dial__head" :cx="seg.head.x" :cy="seg.head.y" r="3" />
      <path :id="seg.id" class="sn-dial__guide" :d="seg.guide" />
      <text class="sn-dial__label" aria-hidden="true">
        <textPath :href="`#${seg.id}`" startOffset="50%" text-anchor="middle">{{ seg.text }}</textPath>
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { chapterLink, courses, locate, topicLink } from '../../courses'
import { progressKey } from '../composables/progress'
import { openSearch } from '../composables/search'

interface Suggestion {
  link: string
  no: string
  title: string
  meta: string
}

interface Scored {
  score: number
  rank: number
  item: Suggestion
}

const GLYPHS: Record<string, string[]> = {
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '0': ['01110', '10001', '10001', '10001', '10001', '10001', '01110']
}
const DIGITS = ['4', '0', '4']
const PITCH = 16
const RADIUS = 5
const DIGIT_COLUMNS = 7
const ROWS = 7
const COLUMNS = DIGITS.length * DIGIT_COLUMNS - 2
const MISSING = { digit: 1, row: 6, col: 3 }
const MATCH_THRESHOLD = 0.6
const TOPIC_LIMIT = 3

const missingX = (MISSING.digit * DIGIT_COLUMNS + MISSING.col) * PITCH + PITCH / 2
const lost = { x: missingX + 26, y: ROWS * PITCH + 16 }
const floorY = lost.y + RADIUS + 0.5
const viewBox = `0 0 ${COLUMNS * PITCH} ${floorY + 4}`

const dots = Array.from({ length: COLUMNS * ROWS }, (_, i) => {
  const row = Math.floor(i / COLUMNS)
  const col = i % COLUMNS
  const digit = Math.floor(col / DIGIT_COLUMNS)
  const inner = col % DIGIT_COLUMNS
  const lit = inner < 5 && GLYPHS[DIGITS[digit]][row][inner] === '1'
  const missing = digit === MISSING.digit && row === MISSING.row && inner === MISSING.col
  return {
    key: i,
    x: col * PITCH + PITCH / 2,
    y: row * PITCH + PITCH / 2,
    state: missing ? 'is-missing' : lit ? 'is-on' : ''
  }
})

const route = useRoute()
const shownPath = ref('')
const requested = ref('')

function decode(path: string): string {
  try {
    return decodeURI(path)
  } catch {
    return path
  }
}

function syncPath() {
  shownPath.value = decode(route.path)
  requested.value = progressKey(shownPath.value)
}

onMounted(syncPath)
watch(() => route.path, syncPath)

function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const above = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1))
      diagonal = above
    }
  }
  return row[b.length]
}

function similarity(a: string, b: string): number {
  if (!a || !b) return 0
  const edit = 1 - distance(a, b) / Math.max(a.length, b.length)
  const left = new Set(a.split('-'))
  const right = new Set(b.split('-'))
  const shared = [...left].filter((word) => right.has(word)).length
  const words = shared / new Set([...left, ...right]).size
  return Math.max(edit, words)
}

function strongest(list: Scored[]): Scored[] {
  return list.filter((s) => s.score >= MATCH_THRESHOLD).sort((a, b) => b.rank - a.rank)
}

const suggestions = computed<Suggestion[]>(() => {
  if (!requested.value) return []
  const segments = requested.value.split('/').filter(Boolean)
  if (!segments.length) return []
  const last = segments[segments.length - 1]
  const place = locate(requested.value)

  const topics: Scored[] = []
  const chapters: Scored[] = []
  const programmes: Scored[] = []

  for (const course of courses) {
    const sameCourse = place?.course === course
    const courseScore = sameCourse ? 1 : similarity(segments[0], course.slug)
    programmes.push({
      score: courseScore,
      rank: courseScore,
      item: { link: `/${course.slug}/`, no: course.mark, title: course.title, meta: 'Eğitimin genel bakışı' }
    })
    for (const chapter of course.chapters) {
      const sameChapter = place?.chapter === chapter
      const chapterScore = sameChapter ? 1 : similarity(segments[1] ?? '', chapter.slug)
      chapters.push({
        score: chapterScore,
        rank: chapterScore + (sameCourse ? 0.05 : 0),
        item: { link: chapterLink(course, chapter), no: String(chapter.no), title: chapter.title, meta: `${course.title} · Bölüm özeti` }
      })
      if (segments.length < 3) continue
      chapter.topics.forEach((topic, i) => {
        const link = topicLink(course, chapter, topic.slug)
        const topicScore = similarity(last, topic.slug)
        topics.push({
          score: topicScore,
          rank: topicScore + (sameCourse ? 0.05 : 0) + (sameChapter ? 0.1 : 0),
          item: { link, no: `${chapter.no}.${i + 1}`, title: topic.title, meta: `${course.title} · Bölüm ${chapter.no}` }
        })
      })
    }
  }

  const items = strongest(topics)
    .slice(0, TOPIC_LIMIT)
    .map((s) => s.item)
  const parent = strongest(chapters)[0] ?? strongest(programmes)[0]
  if (parent) items.push(parent.item)
  return items
})
</script>

<template>
  <section class="sn-notfound" aria-labelledby="sn-notfound-title">
    <svg class="sn-notfound__matrix" :viewBox="viewBox" aria-hidden="true">
      <circle
        v-for="dot in dots"
        :key="dot.key"
        class="sn-notfound__dot"
        :class="dot.state"
        :cx="dot.x"
        :cy="dot.y"
        :r="RADIUS"
      />
      <line class="sn-notfound__floor" :x1="missingX - 28" :y1="floorY" :x2="lost.x + 44" :y2="floorY" />
      <circle class="sn-notfound__lost" :cx="lost.x" :cy="lost.y" :r="RADIUS" />
    </svg>

    <p class="sn-notfound__eyebrow"><span aria-hidden="true" />404 · Sayfa bulunamadı</p>
    <h1 id="sn-notfound-title" class="sn-notfound__title">Bu sayfa <em>defterde yok.</em></h1>
    <p class="sn-notfound__lead">
      Adres yanlış yazılmış, sayfa taşınmış ya da henüz yazılmamış olabilir. Konuyu arayarak ya da ana sayfadan yeniden
      bulabilirsiniz.
    </p>

    <p v-if="shownPath" class="sn-notfound__path">
      <span>İstenen adres</span>
      <code>{{ shownPath }}</code>
    </p>

    <div class="sn-notfound__actions">
      <a class="sn-btn sn-btn--primary" :href="withBase('/')">
        Ana sayfaya dön
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
      </a>
      <button type="button" class="sn-btn sn-btn--outline" @click="openSearch">
        Konularda ara
        <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.25" /><path d="M10.25 10.25l3.25 3.25" /></svg>
      </button>
    </div>

    <div v-if="suggestions.length" class="sn-notfound__suggest">
      <h2 class="sn-notfound__suggest-title">Aradığınız bunlardan biri olabilir</h2>
      <ol class="sn-list">
        <li v-for="item in suggestions" :key="item.link">
          <a class="sn-row" :href="withBase(item.link)">
            <span class="sn-row__no">{{ item.no }}</span>
            <span class="sn-row__body">
              <span class="sn-row__title">{{ item.title }}</span>
              <span class="sn-row__summary">{{ item.meta }}</span>
            </span>
            <svg class="sn-row__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
          </a>
        </li>
      </ol>
    </div>
  </section>
</template>

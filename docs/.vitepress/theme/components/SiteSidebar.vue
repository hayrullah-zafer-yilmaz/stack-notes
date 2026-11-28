<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { chapterLink, locate, topicCount, topicLink } from '../../courses'
import { progressKey, useProgress } from '../composables/progress'

const route = useRoute()
const { isRead } = useProgress()

const place = computed(() => locate(progressKey(route.path)))
const course = computed(() => place.value?.course ?? null)
const current = computed(() => progressKey(route.path))

const root = ref<HTMLElement>()
const query = ref('')
const open = ref<Set<string>>(new Set())

watch(
  () => place.value?.chapter?.slug,
  (slug) => {
    const target = slug ?? (open.value.size === 0 ? course.value?.chapters[0]?.slug : undefined)
    if (target && !open.value.has(target)) open.value = new Set(open.value).add(target)
  },
  { immediate: true }
)

function toggle(slug: string) {
  const next = new Set(open.value)
  next.has(slug) ? next.delete(slug) : next.add(slug)
  open.value = next
}

function fold(text: string) {
  return text.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function splitTitle(title: string) {
  const match = title.match(/^(.*?)\s*\(([^()]*)\)$/)
  if (!match || !match[1]) return { main: title, en: '' }
  return { main: match[1], en: match[2] }
}

const chapters = computed(() => {
  const c = course.value
  if (!c) return []
  return c.chapters.map((chapter) => {
    const topics = chapter.topics.map((topic, i) => {
      const link = topicLink(c, chapter, topic.slug)
      return {
        link,
        ...splitTitle(topic.title),
        search: fold(topic.title),
        no: `${chapter.no}.${i + 1}`,
        done: isRead(link)
      }
    })
    return {
      chapter,
      overview: chapterLink(c, chapter),
      topics,
      done: topics.filter((t) => t.done).length
    }
  })
})

const needle = computed(() => fold(query.value.trim()))

const visible = computed(() => {
  if (!needle.value) return chapters.value
  return chapters.value
    .map((item) => ({ ...item, topics: item.topics.filter((t) => t.search.includes(needle.value) || t.no === query.value.trim()) }))
    .filter((item) => item.topics.length)
})

const matchCount = computed(() => visible.value.reduce((sum, item) => sum + item.topics.length, 0))

function isOpen(slug: string) {
  return Boolean(needle.value) || open.value.has(slug)
}

const doneTotal = computed(() => chapters.value.reduce((sum, ch) => sum + ch.done, 0))
const total = computed(() => (course.value ? topicCount(course.value) : 0))
const percent = computed(() => (total.value ? Math.round((doneTotal.value / total.value) * 100) : 0))

function onFilterKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && query.value) {
    event.stopPropagation()
    query.value = ''
  }
}

function revealActive(smooth: boolean) {
  if (window.innerWidth < 960) return
  const scroller = root.value?.closest<HTMLElement>('.VPSidebar')
  const active = root.value?.querySelector<HTMLElement>('.sn-side__topic.active')
  const head = root.value?.querySelector<HTMLElement>('.sn-side__head')
  if (!scroller || !active) return
  const box = active.getBoundingClientRect()
  const frame = scroller.getBoundingClientRect()
  const top = frame.top + (head?.offsetHeight ?? 0) + 64
  if (box.top >= top && box.bottom <= frame.bottom - 24) return
  const target = scroller.scrollTop + box.top - frame.top - frame.height / 2 + box.height / 2
  scroller.scrollTo({ top: Math.max(0, target), behavior: smooth ? 'smooth' : 'auto' })
}

watch(
  () => route.path,
  async () => {
    query.value = ''
    await nextTick()
    revealActive(true)
  }
)

onMounted(() => nextTick(() => revealActive(false)))
</script>

<template>
  <div v-if="course" ref="root" class="sn-side">
    <div class="sn-side__head">
      <a class="sn-side__course" :href="withBase(`/${course.slug}/`)" :class="{ active: current === `/${course.slug}/` }">
        <span class="sn-side__mark">{{ course.mark }}</span>
        <span class="sn-side__course-body">
          <span class="sn-side__course-title" :lang="course.titleLang">{{ course.title }}</span>
          <span class="sn-side__course-meta">{{ course.chapters.length }} bölüm · {{ total }} konu</span>
        </span>
        <span class="sn-side__course-percent">%{{ percent }}</span>
      </a>

      <div class="sn-side__bar" role="progressbar" :aria-valuenow="doneTotal" aria-valuemin="0" :aria-valuemax="total" :aria-label="`${total} konudan ${doneTotal} tanesi okundu`">
        <span :style="{ width: `${percent}%` }" />
      </div>

      <label class="sn-side__filter">
        <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" /><path d="m13.5 13.5-3.2-3.2" /></svg>
        <span class="sn-side__sr">Bu eğitimin konularında ara</span>
        <input v-model="query" type="search" placeholder="Konularda ara" autocomplete="off" spellcheck="false" @keydown="onFilterKey" />
        <button v-if="query" type="button" class="sn-side__filter-clear" aria-label="Aramayı temizle" @click="query = ''">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 5l6 6M11 5l-6 6" /></svg>
        </button>
      </label>
      <p v-if="needle" class="sn-side__filter-result" aria-live="polite">
        {{ matchCount ? `${matchCount} konu bulundu` : 'Eşleşen konu yok' }}
      </p>
    </div>

    <section
      v-for="item in visible"
      :key="item.chapter.slug"
      class="sn-side__chapter"
      :class="{ open: isOpen(item.chapter.slug), current: place?.chapter?.slug === item.chapter.slug }"
    >
      <button
        type="button"
        class="sn-side__chapter-head"
        :aria-expanded="isOpen(item.chapter.slug)"
        :aria-controls="`sn-ch-${item.chapter.slug}`"
        @click="toggle(item.chapter.slug)"
      >
        <span class="sn-side__chapter-no">{{ item.chapter.no }}</span>
        <span class="sn-side__chapter-body">
          <span class="sn-side__chapter-title">{{ item.chapter.title }}</span>
          <span class="sn-side__chapter-meta">
            <span class="sn-side__chapter-track"><span :style="{ width: `${item.topics.length ? (item.done / item.topics.length) * 100 : 0}%` }" /></span>
            {{ needle ? `${item.topics.length} sonuç` : `${item.done}/${item.topics.length}` }}
          </span>
        </span>
        <svg class="sn-side__chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
      </button>

      <ol v-show="isOpen(item.chapter.slug)" :id="`sn-ch-${item.chapter.slug}`" class="sn-side__topics">
        <li v-if="!needle">
          <a
            class="sn-side__topic sn-side__topic--overview"
            :class="{ active: current === item.overview }"
            :aria-current="current === item.overview ? 'page' : undefined"
            :href="withBase(item.overview)"
          >
            <span class="sn-side__topic-no">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4h10M3 8h10M3 12h6" /></svg>
            </span>
            <span class="sn-side__topic-title">Bölüm özeti</span>
          </a>
        </li>
        <li v-for="topic in item.topics" :key="topic.link">
          <a
            class="sn-side__topic"
            :class="{ active: current === topic.link, done: topic.done }"
            :aria-current="current === topic.link ? 'page' : undefined"
            :href="withBase(topic.link)"
          >
            <span class="sn-side__topic-no">
              <svg v-if="topic.done && current !== topic.link" viewBox="0 0 16 16" aria-label="okundu"><path d="M3.5 8.5l3 3 6-7" /></svg>
              <template v-else>{{ topic.no }}</template>
            </span>
            <span class="sn-side__topic-title">
              <span>{{ topic.main }}</span>
              <span v-if="topic.en" class="sn-side__topic-en" lang="en" :title="topic.en">{{ topic.en }}</span>
            </span>
          </a>
        </li>
      </ol>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { chapterLink, courses, topicLink, upcomingCourses } from '../../courses'
import { prefersReducedMotion } from '../composables/motion'
import { useProgress } from '../composables/progress'
import { courseIcons } from '../icons'

const props = defineProps<{ restoreFocus: boolean; startCourse?: string }>()
const emit = defineEmits<{ closing: []; closed: [] }>()

const { isRead } = useProgress()
const root = ref<HTMLDivElement>()
const scroller = ref<HTMLDivElement>()
const search = ref<HTMLInputElement>()
const phase = ref<'enter' | 'open' | 'leave'>('enter')
const query = ref('')
const reduceMotion = prefersReducedMotion()
let returnFocus: HTMLElement | null = null

const RING = 2 * Math.PI * 22
const normalize = (text: string) => text.toLocaleLowerCase('tr')

const library = computed(() =>
  courses.map((course) => {
    const chapters = course.chapters.map((chapter) => {
      const topics = chapter.topics.map((topic, index) => {
        const link = topicLink(course, chapter, topic.slug)
        return { ...topic, no: `${chapter.no}.${index + 1}`, link, done: isRead(link) }
      })
      const done = topics.filter((t) => t.done).length
      return {
        ...chapter,
        link: chapterLink(course, chapter),
        topics,
        done,
        percent: topics.length ? Math.round((done / topics.length) * 100) : 0
      }
    })
    const total = chapters.reduce((sum, c) => sum + c.topics.length, 0)
    const done = chapters.reduce((sum, c) => sum + c.done, 0)
    return {
      course,
      chapters,
      total,
      done,
      percent: total ? Math.round((done / total) * 100) : 0,
      icon: courseIcons[course.mark]
    }
  })
)

const totals = computed(() => ({
  chapters: library.value.reduce((sum, e) => sum + e.chapters.length, 0),
  topics: library.value.reduce((sum, e) => sum + e.total, 0)
}))

const courseSlug = ref<string | undefined>(props.startCourse)
const chapterSlug = ref<string>()

const entry = computed(() => library.value.find((e) => e.course.slug === courseSlug.value))
const chapter = computed(() => entry.value?.chapters.find((c) => c.slug === chapterSlug.value))
const stage = computed(() => (chapter.value ? 'chapter' : entry.value ? 'course' : 'home'))
const stageKey = computed(() => `${stage.value}:${courseSlug.value ?? ''}:${chapterSlug.value ?? ''}`)

const resume = computed(() => {
  const current = library.value.find((e) => e.done > 0 && e.done < e.total)
  if (!current) return undefined
  for (const c of current.chapters) {
    const topic = c.topics.find((t) => !t.done)
    if (topic) return { course: current.course, chapter: c, topic }
  }
  return undefined
})

const words = computed(() => normalize(query.value).split(/\s+/).filter(Boolean))

const results = computed(() => {
  if (!words.value.length) return []
  return library.value
    .flatMap((e) => e.chapters.flatMap((c) => c.topics.map((topic) => ({ topic, chapter: c, course: e.course }))))
    .filter(({ topic }) => {
      const haystack = normalize(`${topic.no} ${topic.title} ${topic.summary}`)
      return words.value.every((word) => haystack.includes(word))
    })
    .slice(0, 60)
})

function highlight(text: string) {
  if (!words.value.length) return [{ text, hit: false }]
  const lower = normalize(text)
  const marks = new Array(text.length).fill(false)
  for (const word of words.value) {
    let from = lower.indexOf(word)
    while (from !== -1) {
      for (let i = from; i < from + word.length; i++) marks[i] = true
      from = lower.indexOf(word, from + word.length)
    }
  }
  const parts: { text: string; hit: boolean }[] = []
  for (let i = 0; i < text.length; i++) {
    const last = parts[parts.length - 1]
    if (last && last.hit === marks[i]) last.text += text[i]
    else parts.push({ text: text[i], hit: marks[i] })
  }
  return parts
}

function go(course?: string, chapterName?: string) {
  courseSlug.value = course
  chapterSlug.value = chapterName
  query.value = ''
  scroller.value?.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

function back() {
  if (chapterSlug.value) go(courseSlug.value)
  else go()
}

function close() {
  if (phase.value === 'leave') return
  phase.value = 'leave'
  document.documentElement.classList.remove('sn-library-open')
  emit('closing')
  if (reduceMotion) emit('closed')
}

function onTransitionEnd(event: TransitionEvent) {
  if (event.target !== root.value || event.propertyName !== 'opacity') return
  if (phase.value === 'leave') emit('closed')
  else if (phase.value === 'open') search.value?.focus({ preventScroll: true })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    if (query.value) query.value = ''
    else close()
    return
  }
  if (event.key !== 'Tab' || !root.value) return
  const focusable = [...root.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input')].filter(
    (el) => el.offsetParent !== null
  )
  if (!focusable.length) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

onMounted(async () => {
  returnFocus = document.activeElement as HTMLElement | null
  document.documentElement.classList.add('sn-library-open')
  await nextTick()
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      phase.value = 'open'
      if (reduceMotion) search.value?.focus({ preventScroll: true })
    })
  )
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('sn-library-open')
  if (props.restoreFocus && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true })
})
</script>

<template>
  <Teleport to="body">
    <div
      ref="root"
      class="sn-library"
      :class="`is-${phase}`"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sn-library-title"
      @keydown="onKeydown"
      @transitionend="onTransitionEnd"
    >
      <div class="sn-library__veil" aria-hidden="true" />

      <div ref="scroller" class="sn-lib">
        <header class="sn-lib__bar">
          <p class="sn-lib__brand">
            <span class="sn-lib__orb" aria-hidden="true" />
            Bilgi küresi
          </p>
          <nav v-if="stage !== 'home' && !query" class="sn-lib__trail" aria-label="Konum">
            <button type="button" class="sn-lib__back" aria-label="Geri" title="Geri" @click="back">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4L6 8l4 4" /></svg>
            </button>
            <ol>
              <li><button type="button" @click="go()">Eğitimler</button></li>
              <li v-if="entry">
                <button
                  type="button"
                  :lang="entry.course.titleLang"
                  :aria-current="stage === 'course' ? 'page' : undefined"
                  @click="go(entry.course.slug)"
                >
                  {{ entry.course.title }}
                </button>
              </li>
              <li v-if="chapter"><span aria-current="page">Bölüm {{ chapter.no }}</span></li>
            </ol>
          </nav>
          <button type="button" class="sn-lib__close" @click="close">
            Küreden çık
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
          </button>
        </header>

        <div class="sn-lib__stage">
          <header class="sn-lib__intro">
            <template v-if="query">
              <p class="sn-lib__kicker">Arama</p>
              <h2 id="sn-library-title" class="sn-lib__title">
                {{ results.length ? `${results.length}${results.length === 60 ? '+' : ''} konu bulundu` : 'Eşleşen konu yok' }}
              </h2>
            </template>
            <template v-else-if="stage === 'home'">
              <p class="sn-lib__kicker">Eğitim notları</p>
              <h2 id="sn-library-title" class="sn-lib__title">Hangi eğitimle başlamak istersiniz?</h2>
              <p class="sn-lib__lead">
                {{ library.length }} eğitim · {{ totals.chapters }} bölüm · {{ totals.topics }} konu
              </p>
            </template>
            <template v-else-if="stage === 'course' && entry">
              <p class="sn-lib__kicker">Eğitim</p>
              <h2 id="sn-library-title" class="sn-lib__title" :lang="entry.course.titleLang">{{ entry.course.title }}</h2>
              <p class="sn-lib__lead">{{ entry.course.summary }}</p>
              <p class="sn-lib__progress">
                <span class="sn-lib__line"><span :style="{ width: `${entry.percent}%` }" /></span>
                {{ entry.done }} / {{ entry.total }} konu okundu
              </p>
            </template>
            <template v-else-if="chapter && entry">
              <p class="sn-lib__kicker" :lang="entry.course.titleLang">{{ entry.course.title }} · Bölüm {{ chapter.no }}</p>
              <h2 id="sn-library-title" class="sn-lib__title">{{ chapter.title }}</h2>
              <p class="sn-lib__lead">{{ chapter.summary }}</p>
              <p class="sn-lib__progress">
                <span class="sn-lib__line"><span :style="{ width: `${chapter.percent}%` }" /></span>
                {{ chapter.done }} / {{ chapter.topics.length }} konu okundu
                <a class="sn-lib__chapter-link" :href="withBase(chapter.link)">
                  Bölüm sayfası
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                </a>
              </p>
            </template>
          </header>

          <label class="sn-lib__search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" /></svg>
            <input
              ref="search"
              v-model="query"
              type="search"
              :placeholder="`${totals.topics} konuda arayın`"
              aria-label="Konularda ara"
            />
            <button v-if="query" type="button" class="sn-lib__clear" aria-label="Aramayı temizle" @click="query = ''">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
            </button>
          </label>

          <Transition name="sn-stage" mode="out-in">
            <ol v-if="query" key="results" class="sn-lib__list">
              <li v-for="item in results" :key="item.topic.link">
                <a class="sn-lib__row" :class="{ 'is-done': item.topic.done }" :href="withBase(item.topic.link)">
                  <span class="sn-lib__no">{{ item.topic.no }}</span>
                  <span class="sn-lib__row-text">
                    <strong>
                      <template v-for="(part, i) in highlight(item.topic.title)" :key="i">
                        <mark v-if="part.hit">{{ part.text }}</mark>
                        <template v-else>{{ part.text }}</template>
                      </template>
                    </strong>
                    <small :lang="item.course.titleLang">{{ item.course.title }} · {{ item.chapter.title }}</small>
                  </span>
                  <svg v-if="item.topic.done" class="sn-lib__check" viewBox="0 0 16 16" aria-label="okundu">
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                  <svg v-else class="sn-lib__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
                </a>
              </li>
            </ol>

            <div v-else-if="stage === 'home'" :key="stageKey" class="sn-lib__home">
              <a v-if="resume" class="sn-lib__resume" :href="withBase(resume.topic.link)">
                <span class="sn-lib__resume-dot" aria-hidden="true" />
                <span class="sn-lib__resume-text">
                  <small>Kaldığınız yer</small>
                  <strong>{{ resume.topic.no }} · {{ resume.topic.title }}</strong>
                </span>
                <span class="sn-lib__resume-go">
                  Devam et
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                </span>
              </a>

              <section class="sn-lib__section" aria-labelledby="sn-lib-live">
                <header class="sn-lib__section-head">
                  <h3 id="sn-lib-live">Eğitimler</h3>
                  <span>{{ library.length }} yayında</span>
                </header>
                <ul class="sn-lib__cards">
                  <li v-for="(e, index) in library" :key="e.course.slug" :style="{ '--i': index }">
                    <button type="button" class="sn-lib__card" @click="go(e.course.slug)">
                      <span class="sn-lib__card-top">
                        <span class="sn-lib__mark" aria-hidden="true">
                          <svg v-if="e.icon" viewBox="0 0 24 24"><path :d="e.icon" /></svg>
                          <template v-else>{{ e.course.mark }}</template>
                        </span>
                        <span class="sn-lib__ring" aria-hidden="true">
                          <svg viewBox="0 0 48 48">
                            <circle class="sn-lib__ring-track" cx="24" cy="24" r="22" />
                            <circle
                              class="sn-lib__ring-value"
                              cx="24"
                              cy="24"
                              r="22"
                              :stroke-dasharray="`${(e.percent / 100) * RING} ${RING}`"
                            />
                          </svg>
                          <span>%{{ e.percent }}</span>
                        </span>
                      </span>
                      <strong class="sn-lib__card-title" :lang="e.course.titleLang">{{ e.course.title }}</strong>
                      <span class="sn-lib__card-text">{{ e.course.summary }}</span>
                      <span class="sn-lib__card-meta">
                        {{ e.chapters.length }} bölüm · {{ e.total }} konu
                        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                      </span>
                    </button>
                  </li>
                </ul>
              </section>

              <section v-if="upcomingCourses.length" class="sn-lib__section" aria-labelledby="sn-lib-soon">
                <header class="sn-lib__section-head">
                  <h3 id="sn-lib-soon">Yakında</h3>
                  <span>{{ upcomingCourses.length }} eğitim hazırlanıyor</span>
                </header>
                <ul class="sn-lib__upcoming">
                  <li v-for="(course, index) in upcomingCourses" :key="course.mark" :style="{ '--i': library.length + index }">
                    <span class="sn-lib__upcoming-mark" aria-hidden="true">
                      <svg v-if="courseIcons[course.mark]" viewBox="0 0 24 24"><path :d="courseIcons[course.mark]" /></svg>
                      <template v-else>{{ course.mark }}</template>
                    </span>
                    <span class="sn-lib__upcoming-text">
                      <strong>{{ course.title }}</strong>
                      <small>{{ course.summary }}</small>
                    </span>
                  </li>
                </ul>
              </section>
            </div>

            <ul v-else-if="stage === 'course' && entry" :key="stageKey" class="sn-lib__chapters">
              <li v-for="(c, index) in entry.chapters" :key="c.slug" :style="{ '--i': index }">
                <button type="button" class="sn-lib__chapter" @click="go(entry.course.slug, c.slug)">
                  <span class="sn-lib__chapter-no">{{ String(c.no).padStart(2, '0') }}</span>
                  <span class="sn-lib__chapter-body">
                    <strong>{{ c.title }}</strong>
                    <small>{{ c.summary }}</small>
                    <span class="sn-lib__chapter-meta">
                      <span class="sn-lib__line"><span :style="{ width: `${c.percent}%` }" /></span>
                      {{ c.done }} / {{ c.topics.length }} konu
                    </span>
                  </span>
                  <svg class="sn-lib__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
                </button>
              </li>
            </ul>

            <ol v-else-if="chapter" :key="stageKey" class="sn-lib__list">
              <li v-for="(topic, index) in chapter.topics" :key="topic.slug" :style="{ '--i': Math.min(index, 12) }">
                <a class="sn-lib__row" :class="{ 'is-done': topic.done }" :href="withBase(topic.link)">
                  <span class="sn-lib__no">{{ topic.no }}</span>
                  <span class="sn-lib__row-text">
                    <strong>{{ topic.title }}</strong>
                    <small>{{ topic.summary }}</small>
                  </span>
                  <svg v-if="topic.done" class="sn-lib__check" viewBox="0 0 16 16" aria-label="okundu">
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                  <svg v-else class="sn-lib__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
                </a>
              </li>
            </ol>
          </Transition>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { courses, topicCount, topicLink } from '../../courses'
import { courseIcons } from '../icons'
import { useProgress } from '../composables/progress'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const route = useRoute()
const { isRead } = useProgress()
const panel = ref<HTMLElement>()

const entries = computed(() =>
  courses.map((course) => {
    let next: { link: string; label: string } | null = null
    let done = 0
    for (const chapter of course.chapters) {
      for (const [i, topic] of chapter.topics.entries()) {
        const link = topicLink(course, chapter, topic.slug)
        if (isRead(link)) done += 1
        else next ??= { link, label: `${chapter.no}.${i + 1} ${topic.title}` }
      }
    }
    const total = topicCount(course)
    return {
      course,
      icon: courseIcons[course.mark],
      done,
      total,
      percent: total ? Math.round((done / total) * 100) : 0,
      next: done > 0 ? next : null,
      finished: total > 0 && done === total
    }
  })
)

const overall = computed(() => {
  const done = entries.value.reduce((sum, e) => sum + e.done, 0)
  const total = entries.value.reduce((sum, e) => sum + e.total, 0)
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 }
})

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  async (value) => {
    if (value) {
      window.addEventListener('keydown', onKey)
      await nextTick()
      panel.value?.focus()
    } else {
      window.removeEventListener('keydown', onKey)
    }
  }
)

watch(
  () => route.path,
  () => emit('close')
)

onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="sn-sheet">
      <div v-if="open" class="sn-sheet" @click.self="emit('close')">
        <section
          ref="panel"
          class="sn-sheet__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sn-sheet-title"
          tabindex="-1"
        >
          <span class="sn-sheet__handle" aria-hidden="true" />
          <header class="sn-sheet__head">
            <div>
              <h2 id="sn-sheet-title">İlerlemeniz</h2>
              <p>{{ overall.done }} / {{ overall.total }} konu okundu</p>
            </div>
            <span class="sn-sheet__percent">%{{ overall.percent }}</span>
            <button type="button" class="sn-sheet__close" aria-label="Kapat" @click="emit('close')">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
            </button>
          </header>

          <ul class="sn-sheet__list">
            <li v-for="entry in entries" :key="entry.course.slug" class="sn-sheet__card">
              <div class="sn-sheet__card-top">
                <span class="sn-sheet__mark" aria-hidden="true">
                  <svg v-if="entry.icon" viewBox="0 0 24 24"><path :d="entry.icon" /></svg>
                  <template v-else>{{ entry.course.mark }}</template>
                </span>
                <span class="sn-sheet__card-body">
                  <strong :lang="entry.course.titleLang">{{ entry.course.title }}</strong>
                  <small>{{ entry.done }} / {{ entry.total }} konu</small>
                </span>
                <span class="sn-sheet__card-percent">%{{ entry.percent }}</span>
              </div>
              <span class="sn-sheet__track"><span :style="{ width: `${entry.percent}%` }" /></span>
              <a v-if="entry.next" class="sn-sheet__action is-primary" :href="withBase(entry.next.link)">
                <span>
                  <em>Devam et</em>
                  {{ entry.next.label }}
                </span>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </a>
              <a v-else class="sn-sheet__action" :href="withBase(`/${entry.course.slug}/`)">
                <span>{{ entry.finished ? 'Tekrar göz at' : 'Bölümlere göz at' }}</span>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </a>
            </li>
          </ul>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

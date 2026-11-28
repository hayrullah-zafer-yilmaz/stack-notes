<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { chapterLink, courses, topicLink } from '../../courses'
import { useProgress } from '../composables/progress'

const props = defineProps<{ course: string }>()
const { isRead } = useProgress()

const course = computed(() => courses.find((c) => c.slug === props.course) ?? null)

const chapters = computed(() => {
  const c = course.value
  if (!c) return []
  return c.chapters.map((chapter) => {
    const done = chapter.topics.filter((t) => isRead(topicLink(c, chapter, t.slug))).length
    return { chapter, link: chapterLink(c, chapter), done, percent: (done / chapter.topics.length) * 100 }
  })
})
</script>

<template>
  <ol v-if="course" class="sn-chapters">
    <li v-for="item in chapters" :key="item.chapter.slug">
      <a class="sn-chapter" :href="withBase(item.link)">
        <span class="sn-chapter__no">{{ String(item.chapter.no).padStart(2, '0') }}</span>
        <span class="sn-chapter__body">
          <span class="sn-chapter__kicker">Bölüm {{ item.chapter.no }} · {{ item.chapter.topics.length }} konu</span>
          <span class="sn-chapter__title">{{ item.chapter.title }}</span>
          <span class="sn-chapter__summary">{{ item.chapter.summary }}</span>
          <span class="sn-chapter__progress">
            <span class="sn-chapter__bar" aria-hidden="true"><span :style="{ width: `${item.percent}%` }" /></span>
            <span>{{ item.done }} / {{ item.chapter.topics.length }} okundu</span>
          </span>
        </span>
        <svg class="sn-chapter__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
      </a>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { courses, topicLink } from '../../courses'
import { useProgress } from '../composables/progress'

const props = defineProps<{ course: string; chapter: string }>()
const { isRead } = useProgress()

const data = computed(() => {
  const course = courses.find((c) => c.slug === props.course)
  const chapter = course?.chapters.find((c) => c.slug === props.chapter)
  if (!course || !chapter) return null
  return {
    chapter,
    topics: chapter.topics.map((topic, i) => {
      const link = topicLink(course, chapter, topic.slug)
      return { ...topic, link, no: `${chapter.no}.${i + 1}`, done: isRead(link) }
    })
  }
})
</script>

<template>
  <ol v-if="data" class="sn-list">
    <li v-for="topic in data.topics" :key="topic.slug">
      <a class="sn-row" :class="{ done: topic.done }" :href="withBase(topic.link)">
        <span class="sn-row__no">
          <svg v-if="topic.done" viewBox="0 0 16 16" aria-label="okundu"><path d="M3.5 8.5l3 3 6-7" /></svg>
          <template v-else>{{ topic.no }}</template>
        </span>
        <span class="sn-row__body">
          <span class="sn-row__title">{{ topic.title }}</span>
          <span class="sn-row__summary">{{ topic.summary }}</span>
        </span>
        <svg class="sn-row__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
      </a>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { chapterLink, locate } from '../../courses'
import { progressKey } from '../composables/progress'
import ReadToggle from './ReadToggle.vue'

const route = useRoute()
const { frontmatter } = useData()
const place = computed(() => locate(progressKey(route.path)))

const position = computed(() => {
  const p = place.value
  if (!p?.chapter || !p.topic) return null
  const total = p.chapter.topics.length
  return { no: `${p.chapter.no}.${p.topicNo}`, index: p.topicNo, total, percent: (p.topicNo / total) * 100 }
})

const minutes = computed(() => frontmatter.value.readingTime as number | undefined)
</script>

<template>
  <header v-if="place" class="sn-topic-head">
    <nav class="sn-crumbs" aria-label="Konum">
      <a :href="withBase(`/${place.course.slug}/`)">{{ place.course.title }}</a>
      <template v-if="place.chapter">
        <svg class="sn-crumbs__sep" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
        <a :href="withBase(chapterLink(place.course, place.chapter))">Bölüm {{ place.chapter.no }} · {{ place.chapter.title }}</a>
      </template>
    </nav>

    <div class="sn-topic-meta">
      <span v-if="position" class="sn-chip sn-chip--accent">Konu {{ position.no }}</span>
      <span v-else-if="place.chapter" class="sn-chip sn-chip--accent">Bölüm {{ place.chapter.no }}</span>
      <span v-if="minutes && position" class="sn-chip">
        <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" /><path d="M8 5v3l2 1.5" /></svg>
        {{ minutes }} dk okuma
      </span>
      <span v-if="position" class="sn-topic-meta__pos">
        <span class="sn-topic-meta__track" aria-hidden="true"><span :style="{ width: `${position.percent}%` }" /></span>
        {{ position.index }} / {{ position.total }}
      </span>
      <ReadToggle v-if="position" compact />
    </div>
  </header>
</template>

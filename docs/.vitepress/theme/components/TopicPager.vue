<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { coursePages, locate } from '../../courses'
import { progressKey } from '../composables/progress'

const route = useRoute()

const pager = computed(() => {
  const place = locate(progressKey(route.path))
  if (!place) return null
  const pages = coursePages(place.course)
  const i = pages.findIndex((p) => p.link === progressKey(route.path))
  if (i < 0) return null
  const next = pages[i + 1] ?? null
  return {
    prev: pages[i - 1] ?? null,
    next,
    nextIsChapter: !!next && next.label.startsWith('Bölüm')
  }
})
</script>

<template>
  <nav v-if="pager && (pager.prev || pager.next)" class="sn-pager" aria-label="Önceki ve sonraki konu">
    <a v-if="pager.prev" class="sn-pager__card sn-pager__card--prev" :href="withBase(pager.prev.link)">
      <span class="sn-pager__dir">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 4L6 8l4 4" /></svg>
        Önceki
      </span>
      <span class="sn-pager__title"><span class="sn-pager__no">{{ pager.prev.label }}</span>{{ pager.prev.title }}</span>
    </a>
    <span v-else />

    <a
      v-if="pager.next"
      class="sn-pager__card sn-pager__card--next"
      :class="{ 'sn-pager__card--chapter': pager.nextIsChapter }"
      :href="withBase(pager.next.link)"
    >
      <span class="sn-pager__dir">
        {{ pager.nextIsChapter ? 'Sıradaki bölüm' : 'Sonraki' }}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
      </span>
      <span class="sn-pager__title"><span class="sn-pager__no">{{ pager.next.label }}</span>{{ pager.next.title }}</span>
    </a>
  </nav>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { courses } from '../../courses'
import { useOpenGlobe } from '../composables/globe'
import { openSearch } from '../composables/search'
import ProgressSheet from './ProgressSheet.vue'

const { frontmatter } = useData()
const route = useRoute()
const progressOpen = ref(false)

const isHome = computed(() => frontmatter.value.layout === 'home')
const inCourse = computed(() => courses.some((course) => route.path.startsWith(withBase(`/${course.slug}/`))))

const openGlobe = useOpenGlobe()

function openMenu() {
  const sidebarToggle = document.querySelector<HTMLButtonElement>('.VPLocalNav .menu')
  const screenToggle = document.querySelector<HTMLButtonElement>('.VPNavBarHamburger')
  ;(sidebarToggle ?? screenToggle)?.click()
}

</script>

<template>
  <nav class="sn-tabbar" aria-label="Hızlı gezinme">
    <a
      class="sn-tabbar__item"
      :class="{ 'is-active': isHome }"
      :href="withBase('/')"
      :aria-current="isHome ? 'page' : undefined"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />
      </svg>
      <span>Ana sayfa</span>
    </a>
    <button type="button" class="sn-tabbar__item" :class="{ 'is-active': inCourse }" @click="openGlobe">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16M12 4c2.6 2.4 2.6 13.6 0 16M12 4c-2.6 2.4-2.6 13.6 0 16" />
      </svg>
      <span>Eğitimler</span>
    </button>
    <button type="button" class="sn-tabbar__search" aria-label="Ara" @click="openSearch">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-4.2-4.2" />
      </svg>
    </button>
    <button
      type="button"
      class="sn-tabbar__item"
      :class="{ 'is-active': progressOpen }"
      aria-haspopup="dialog"
      :aria-expanded="progressOpen"
      @click="progressOpen = !progressOpen"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4a8 8 0 0 1 7.6 10.5" class="sn-tabbar__arc" />
        <path d="M9 12.5l2 2 4-4.5" />
      </svg>
      <span>İlerleme</span>
    </button>
    <button type="button" class="sn-tabbar__item" @click="openMenu">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h10" />
      </svg>
      <span>Menü</span>
    </button>
  </nav>
  <ProgressSheet :open="progressOpen" @close="progressOpen = false" />
</template>

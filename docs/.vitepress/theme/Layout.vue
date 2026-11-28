<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useData, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { locate } from '../courses'
import { progressKey } from './composables/progress'
import GlobeNavButton from './components/GlobeNavButton.vue'
import HomeHero from './components/HomeHero.vue'
import MobileTabBar from './components/MobileTabBar.vue'
import NotFoundPage from './components/NotFoundPage.vue'
import ReadingProgress from './components/ReadingProgress.vue'
import ReadToggle from './components/ReadToggle.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteSidebar from './components/SiteSidebar.vue'
import TopicEyebrow from './components/TopicEyebrow.vue'
import TopicPager from './components/TopicPager.vue'
import { installSmoothAnchors } from './composables/smoothAnchors'

const { Layout } = DefaultTheme
const route = useRoute()
const { frontmatter } = useData()

const place = computed(() => locate(progressKey(route.path)))
const isHome = computed(() => frontmatter.value.layout === 'home')

let removeSmoothAnchors: (() => void) | undefined
onMounted(() => {
  removeSmoothAnchors = installSmoothAnchors()
})
onBeforeUnmount(() => removeSmoothAnchors?.())
</script>

<template>
  <Layout>
    <template #layout-top>
      <ReadingProgress v-if="place" :key="route.path" />
    </template>
    <template #nav-bar-title-after>
      <span class="sn-wordmark" aria-hidden="true">tack<em>Notes</em></span>
    </template>
    <template #nav-bar-content-before>
      <GlobeNavButton />
    </template>
    <template #nav-screen-content-before>
      <GlobeNavButton screen />
    </template>
    <template #home-hero-before>
      <HomeHero />
    </template>
    <template #sidebar-nav-before>
      <SiteSidebar />
    </template>
    <template #doc-before>
      <TopicEyebrow />
    </template>
    <template #not-found>
      <NotFoundPage />
    </template>
    <template #doc-footer-before>
      <ReadToggle />
      <TopicPager />
    </template>
    <template #layout-bottom>
      <SiteFooter v-if="!isHome" />
      <MobileTabBar />
    </template>
  </Layout>
</template>

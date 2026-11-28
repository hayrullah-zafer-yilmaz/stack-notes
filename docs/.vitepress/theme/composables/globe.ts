import { computed } from 'vue'
import { useData, useRouter, withBase } from 'vitepress'
import { GLOBE_HASH } from './resume'

export const OPEN_GLOBE_EVENT = 'sn:open-globe'

export function useOpenGlobe() {
  const { frontmatter } = useData()
  const router = useRouter()
  const isHome = computed(() => frontmatter.value.layout === 'home')

  return function openGlobe() {
    if (isHome.value) window.dispatchEvent(new CustomEvent(OPEN_GLOBE_EVENT))
    else router.go(withBase(`/${GLOBE_HASH}`))
  }
}

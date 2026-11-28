<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { locate } from '../../courses'
import { progressKey, useProgress } from '../composables/progress'

defineProps<{ compact?: boolean }>()

const route = useRoute()
const { isRead, toggleRead } = useProgress()

const place = computed(() => locate(progressKey(route.path)))
const done = computed(() => isRead(route.path))
</script>

<template>
  <template v-if="place?.topic">
    <button
      v-if="compact"
      type="button"
      class="sn-chip sn-read-chip"
      :class="{ done }"
      :aria-pressed="done"
      @click="toggleRead(route.path)"
    >
      <svg v-if="done" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
      <svg v-else viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5" /></svg>
      {{ done ? 'Okundu' : 'Okundu olarak işaretle' }}
    </button>

    <section v-else class="sn-read-card" :class="{ done }" aria-live="polite">
      <span class="sn-read-card__icon" aria-hidden="true">
        <svg viewBox="0 0 16 16"><path v-if="done" d="M3.5 8.5l3 3 6-7" /><path v-else d="M8 3v10M3 8h10" /></svg>
      </span>
      <span class="sn-read-card__text">
        <strong>{{ done ? 'Bu konuyu okudunuz' : 'Bu konuyu bitirdiniz mi?' }}</strong>
        <span>
          {{
            done
              ? `Konu ${place.chapter?.no}.${place.topicNo} sol menüde ✓ ile işaretlendi.`
              : 'İşaretlerseniz sol menüde ✓ ile görünür ve ilerlemenize eklenir.'
          }}
        </span>
      </span>
      <button type="button" class="sn-read-card__btn" @click="toggleRead(route.path)">
        {{ done ? 'Geri al' : 'Okudum' }}
      </button>
    </section>
  </template>
</template>

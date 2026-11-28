<script setup lang="ts">
defineProps<{ caption?: string }>()
</script>

<template>
  <figure class="sn-diagram">
    <div class="sn-diagram__canvas">
      <slot />
    </div>
    <p class="sn-diagram__hint" aria-hidden="true">
      <svg viewBox="0 0 16 16"><path d="M5 5L2 8l3 3M11 5l3 3-3 3M2 8h12" /></svg>
      Şekli yana kaydırarak inceleyin
    </p>
    <figcaption v-if="caption || $slots.caption">
      <slot name="caption">{{ caption }}</slot>
    </figcaption>
  </figure>
</template>

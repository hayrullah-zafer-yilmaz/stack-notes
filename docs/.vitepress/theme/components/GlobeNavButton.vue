<script setup lang="ts">
import { useOpenGlobe } from '../composables/globe'

defineProps<{ screen?: boolean }>()

const openGlobe = useOpenGlobe()
</script>

<template>
  <button type="button" class="sn-globe-nav" :class="{ 'is-screen': screen }" @click="openGlobe">
    <span class="sn-globe-nav__orb" aria-hidden="true" />
    Bilgi küresi
  </button>
</template>

<template>
  <div class="audio-dock" @click.stop>
    <audio ref="audioEl" loop preload="metadata">
      <source src="/audio/ambient-pad.mp3" type="audio/mpeg">
    </audio>
    <button
      :class="{ on: playing }"
      :title="playing ? 'Pausar música ambiental' : 'Reproducir música ambiental'"
      aria-label="Música ambiental"
      @click="toggle"
    >
      <svg v-if="!playing" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
      <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M18.5 5.5a9 9 0 0 1 0 13" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const audioEl = ref(null)
const playing = ref(false)

onMounted(() => {
  if (audioEl.value) audioEl.value.volume = 0.32
})

async function toggle() {
  if (!audioEl.value) return
  if (playing.value) {
    audioEl.value.pause()
    playing.value = false
  } else {
    try {
      await audioEl.value.play()
      playing.value = true
    } catch (e) {
      playing.value = false
    }
  }
}
</script>

<script setup>
import { ref, watch } from 'vue'

// Component properties
const props = defineProps({
  src: {
    type: String,
    default: '',
  },

  alt: {
    type: String,
    default: '',
  },

  icon: {
    type: String,
    default: 'film',
  },

  featured: {
    type: Boolean,
    default: false,
  },
})

// Track whether the image failed to load
const imageError = ref(false)

// Reset the error when the image URL changes
watch(
  () => props.src,
  () => {
    imageError.value = false
  }
)

// Handle broken image URLs
function handleImageError() {
  imageError.value = true
}
</script>

<template>
  <div
    class="relative overflow-hidden bg-base-300"
    :class="
      featured
        ? 'w-full h-full'
        : 'w-20 aspect-[2/3] shrink-0 rounded-xl'
    "
  >
    <!-- Cover image -->
    <img
      v-if="src && !imageError"
      :key="src"
      :src="src"
      :alt="alt"
      :loading="featured ? 'eager' : 'lazy'"
      decoding="async"
      class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      style="image-rendering: auto"
      @error="handleImageError"
    />

    <!-- Fallback artwork -->
    <div
      v-else
      class="poster absolute inset-0
             flex items-center justify-center
             text-white"
    >
      <font-awesome-icon
        :icon="['fas', icon]"
        :class="featured ? 'text-8xl' : 'text-4xl'"
        aria-hidden="true"
      />
    </div>
  </div>
</template>

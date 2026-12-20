<script setup>
import { ref, watch } from 'vue'

// Properties passed to this component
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

// Tracks whether an image failed to load
const imageError = ref(false)

// Reset the error when the image URL changes
watch(
  () => props.src,
  () => {
    imageError.value = false
  }
)

// Called when the browser cannot load the image
function handleImageError() {
  imageError.value = true
}
</script>

<template>
  <div
    class="relative overflow-hidden bg-base-300"
    :class="
      featured
        ? 'w-full h-full min-h-80'
        : 'w-16 h-20 shrink-0 rounded-xl'
    "
  >

    <!-- Display image when available -->
    <img
      v-if="src && !imageError"
      :src="src"
      :alt="alt"
      :loading="featured ? 'eager' : 'lazy'"
      class="w-full h-full object-cover"
      :class="featured ? 'absolute inset-0' : ''"
      @error="handleImageError"
    />

    <!-- Fallback icon -->
    <div
      v-else
      class="w-full h-full poster flex items-center justify-center"
    >
      <font-awesome-icon
        :icon="['fas', icon]"
        class="text-white"
        :class="featured ? 'text-8xl' : 'text-3xl'"
        aria-hidden="true"
      />
    </div>

  </div>
</template>
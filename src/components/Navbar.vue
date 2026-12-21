<script setup>
import { computed } from 'vue'

// Values received from App.vue
const props = defineProps({
  years: Array,
  year: Number,
  theme: String,
})

// Events sent to App.vue
const emit = defineEmits([
  'update:year',
  'toggle-theme',
])

const themeLabel = computed(() => {
  return props.theme === 'dark'
    ? 'Switch to light mode'
    : 'Switch to dark mode'
})
</script>

<template>
  <header class="bg-base-100 border-b border-base-300">

    <div class="navbar h-18 lg:h-20 max-w-7xl mx-auto px-4 lg:px-8">

      <!-- Logo -->
      <div class="navbar-start">
        <a href="#" class="text-2xl lg:text-3xl font-black tracking-tight">THE<span class="text-primary">LIST.</span></a>
      </div>

      <!-- Navigation -->
      <nav
        class="navbar-center hidden lg:flex"
        aria-label="Main navigation"
      >
        <ul class="menu menu-horizontal gap-2 lg:gap-4 text-lg font-medium">
          <li><a href="#rankings">Rankings</a></li>
          <li><a href="#categories">Categories</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </nav>

      <!-- Controls -->
      <div class="navbar-end gap-2">

        <!-- Year selector -->
        <label for="yearSelect" class="sr-only">
          Select year
        </label>

        <select
          id="yearSelect"
          class="select select-md w-28 text-base"
          :value="year"
          @change="
            emit('update:year', Number($event.target.value))
          "
        >
          <option
            v-for="availableYear in years"
            :key="availableYear"
            :value="availableYear"
          >
            {{ availableYear }}
          </option>
        </select>

        <!-- Theme switch -->
        <button
          type="button"
          class="btn btn-ghost btn-circle btn-lg"
          :aria-label="themeLabel"
          @click="emit('toggle-theme')"
        >
          <font-awesome-icon
            :icon="theme === 'dark' ? 'sun' : 'moon'"
            class="text-xl"
            aria-hidden="true"
          />
        </button>

      </div>

    </div>

  </header>
</template>
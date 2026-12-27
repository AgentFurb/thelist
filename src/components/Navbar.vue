<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import type { Theme } from "../types/ranking";

// Data received from App.vue
const props = defineProps<{
  years: number[];
  year: number;
  theme: Theme;
}>();

// Events sent to App.vue
const emit = defineEmits<{
  "update:year": [year: number];
  "toggle-theme": [];
}>();

// Handle year selection
function handleYearChange(event: Event): void {
  const target = event.target;

  if (!(target instanceof HTMLSelectElement)) {
    return;
  }

  emit("update:year", Number(target.value));
}

// Accessible label for the theme switch
const themeLabel = computed<string>(() => {
  return props.theme === "dark"
    ? "Switch to light mode"
    : "Switch to dark mode";
});

// Mobile menu state
const menuOpen = ref<boolean>(false);

// Navigation links
const links = [
  { label: "Rankings", href: "#rankings" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
];

// Close the mobile menu
function closeMenu(): void {
  menuOpen.value = false;
}

// Close the menu when entering desktop layout
let desktopQuery: MediaQueryList | undefined;

function handleBreakpointChange(event: MediaQueryListEvent): void {
  if (event.matches) {
    closeMenu();
  }
}

onMounted(() => {
  desktopQuery = window.matchMedia("(min-width: 64rem)");
  desktopQuery.addEventListener("change", handleBreakpointChange);
});

onUnmounted(() => {
  desktopQuery?.removeEventListener("change", handleBreakpointChange);
});
</script>

<template>
  <header class="bg-base-100 border-b border-base-300">
    <div class="navbar h-18 lg:h-20 max-w-7xl mx-auto px-4 lg:px-8">
      <!-- Logo -->
      <div class="navbar-start">
        <a href="#" class="text-2xl lg:text-3xl font-black tracking-tight"
          >THE<span class="text-primary">LIST.</span></a
        >
      </div>

      <!-- Navigation -->
      <nav class="navbar-center hidden lg:flex" aria-label="Main navigation">
        <ul class="menu menu-horizontal gap-2 lg:gap-4 text-lg font-medium">
          <li><a href="#rankings">Rankings</a></li>
          <li><a href="#categories">Categories</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </nav>

      <!-- Controls -->
      <div class="navbar-end gap-2">
        <!-- Year selector -->
        <label for="yearSelect" class="sr-only"> Select year </label>

        <select
          id="yearSelect"
          class="select select-md w-28 text-base"
          :value="year"
          @change="handleYearChange"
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

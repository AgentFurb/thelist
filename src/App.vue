<script setup>
import About from '@/components/About.vue'
import Categories from '@/components/Categories.vue'
import Footer from '@/components/Footer.vue'
import Hero from '@/components/Hero.vue'
import Navbar from '@/components/Navbar.vue'
import RankingCard from '@/components/RankingCard.vue'
import RankingFeatured from '@/components/RankingFeatured.vue'

import {
  ref,
  computed,
  watch,
  onMounted,
} from 'vue'

// Import our ranking data
import { rankings } from './data/rankings'

// Get all available years
const years = Object.keys(rankings)
  .map(Number)
  .sort((a, b) => b - a)

// Store the selected year
const year = ref(years[0])

// Store the selected category
const categoryId = ref('movies')

// Get categories for the selected year
const categories = computed(() => {
  return rankings[year.value] ?? []
})

// Find the selected category
const category = computed(() => {
  return categories.value.find(
    c => c.id === categoryId.value
  ) ?? categories.value[0]
})

// Get the number-one entry
const winner = computed(() => {
  return category.value?.items[0]
})

// Get rankings 2–10
const otherItems = computed(() => {
  return category.value?.items.slice(1) ?? []
})

// Reset the category when changing years
watch(year, () => {
  categoryId.value = categories.value[0]?.id ?? ''
})

// Get the previously selected theme
const savedTheme = localStorage.getItem('theme')

// Detect the system theme
const systemTheme = window.matchMedia(
  '(prefers-color-scheme: dark)'
).matches ? 'dark' : 'light'

// Prefer the saved theme over the system theme
const theme = ref(savedTheme || systemTheme)

// Apply and save theme changes
watch(theme, (newTheme) => {
  document.documentElement.dataset.theme = newTheme
  localStorage.setItem('theme', newTheme)
}, {
  immediate: true,
})

// Toggle the theme
function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

</script>
<template>
  <div class="min-h-screen bg-base-200 text-base-content">

    <!-- Navigation -->
    <Navbar
      :years="years"
      :year="year"
      :theme="theme"
      @update:year="year = $event"
      @toggle-theme="toggleTheme"
    />

    <!-- Hero -->
    <Hero
      :year="year"
      :categories="categories"
    />

    <!-- Rankings -->
    <main
      id="rankings"
      class="max-w-7xl mx-auto px-5 lg:px-8 py-20"
    >

      <h2 class="text-4xl font-black mb-8">
        The definitive top tens.
      </h2>

      <!-- Category selection -->
      <Categories
        :categories="categories"
        :selected="category?.id"
        @select="categoryId = $event"
      />

      <!-- Featured winner -->
      <RankingFeatured
        v-if="category && winner"
        :category="category"
        :item="winner"
        :year="year"
      />

      <!-- Remaining rankings -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <RankingCard
          v-for="(item, index) in otherItems"
          :key="index"
          :category="category"
          :item="item"
          :rank="index + 2"
        />

      </div>

    </main>

    <!-- About section -->
    <About />

    <!-- Footer -->
    <Footer :year="year" />

  </div>
</template>

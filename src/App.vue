<script setup lang="ts">
import { ref, computed, watch } from "vue";

// Components
import Navbar from "./components/Navbar.vue";
import Hero from "./components/Hero.vue";
import Categories from "./components/Categories.vue";
import RankingFeatured from "./components/RankingFeatured.vue";
import RankingCard from "./components/RankingCard.vue";
import About from "./components/About.vue";
import Footer from "./components/Footer.vue";

// Data
import { rankings } from "./data/rankings";

// Types
import type {
  CategoryId,
  RankingCategory,
  RankingItem,
  Theme,
} from "./types/ranking";

// Available years, newest first
const years: number[] = Object.keys(rankings)
  .map(Number)
  .sort((a, b) => b - a);

const defaultYear = 2026;

const year = ref<number>(
  years.includes(defaultYear) ? defaultYear : (years[0] ?? defaultYear),
);

// Selected category
const categoryId = ref<CategoryId>("movies");

// Theme initialization
const savedTheme = localStorage.getItem("theme");

const systemTheme: Theme = window.matchMedia("(prefers-color-scheme: dark)")
  .matches
  ? "dark"
  : "light";

// Validate saved theme before using it
const initialTheme: Theme =
  savedTheme === "light" || savedTheme === "dark" ? savedTheme : systemTheme;

const theme = ref<Theme>(initialTheme);

// Categories for selected year
const categories = computed<RankingCategory[]>(() => {
  return rankings[year.value] ?? [];
});

// Currently selected category
const category = computed<RankingCategory | undefined>(() => {
  return (
    categories.value.find((c) => c.id === categoryId.value) ??
    categories.value[0]
  );
});

// Featured #1 ranking
const winner = computed<RankingItem | undefined>(() => {
  return category.value?.items[0];
});

// Rankings 2-10
const otherItems = computed<RankingItem[]>(() => {
  return category.value?.items.slice(1) ?? [];
});

// Apply and save theme
watch(
  theme,
  (newTheme) => {
    document.documentElement.dataset.theme = newTheme;
    localStorage.setItem("theme", newTheme);
  },
  { immediate: true },
);

// Reset category when changing years
watch(year, () => {
  categoryId.value = categories.value[0]?.id ?? "movies";
});

// Toggle theme
function toggleTheme(): void {
  theme.value = theme.value === "dark" ? "light" : "dark";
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
    <Hero :year="year" :categories="categories" />

    <!-- Rankings -->
    <main id="rankings" class="max-w-7xl mx-auto px-5 lg:px-8 py-20">
      <h2 class="text-4xl font-black mb-8">The definitive top tens.</h2>

      <!-- Category selection -->
      <Categories
        :categories="categories"
        :selected="category?.id ?? ''"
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
      <div v-if="category" class="grid grid-cols-1 lg:grid-cols-2 gap-4">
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

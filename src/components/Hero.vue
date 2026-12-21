<script setup>
import { computed } from 'vue'

const props = defineProps({
  year: Number,
  categories: Array,
})

// Calculate the total number of selections
const total = computed(() => {
  return props.categories.reduce(
    (count, category) => count + category.items.length,
    0
  )
})
</script>

<template>
  <section class="relative overflow-hidden bg-base-100">

    <div class="absolute inset-0 hero-glow"></div>

    <div class="relative max-w-7xl mx-auto px-5 lg:px-8 py-28 lg:py-36">

      <div class="max-w-4xl">

        <div class="badge badge-primary badge-outline mb-8">
          THE ANNUAL CULTURE EDIT
        </div>

        <h1 class="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none">
          BEST OF<br>

          <span class="brand-gradient">
            {{ year }}.
          </span>
        </h1>

        <p class="text-lg text-base-content/60 mt-8 max-w-2xl">
          The stories we watched. The music we loved.
          The worlds we explored.
        </p>

        <a href="#rankings" class="btn btn-primary btn-lg mt-8">
          Explore the rankings

          <font-awesome-icon icon="arrow-right" />
        </a>

        <!-- Dynamic statistics -->
        <div class="stats bg-transparent shadow-none mt-12">

          <div class="stat">
            <div class="stat-value">
              {{ categories.length }}
            </div>
            <div class="stat-desc">Categories</div>
          </div>

          <div class="stat">
            <div class="stat-value">
              {{ total }}
            </div>
            <div class="stat-desc">Selections</div>
          </div>

          <div class="stat">
            <div class="stat-value">
              {{ year }}
            </div>
            <div class="stat-desc">Year in review</div>
          </div>

        </div>

      </div>

    </div>

  </section>
</template>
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
  <section class="relative overflow-hidden bg-base-100 lg:min-h-[calc(100svh-4rem)]">

    <!-- Background glow -->
    <div class="absolute inset-0 hero-glow"></div>

    <!-- Main container -->
    <div class="relative w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-20 xl:py-28">

      <!-- Content -->
      <div class="max-w-4xl lg:max-w-5xl xl:max-w-6xl">

        <!-- Badge -->
        <div class="badge badge-primary badge-outline mb-8">
          THE ANNUAL CULTURE EDIT
        </div>

        <!-- Heading -->
        <h1 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[10rem] 2xl:text-[12rem] font-black tracking-tighter leading-[0.95]">
          BEST OF<br />

          <span class="brand-gradient">
            {{ year }}.
          </span>
        </h1>

        <!-- Introduction -->
        <p class="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-base-content/60 mt-6 lg:mt-12 max-w-3xl">
          The stories we watched. The music we loved.
          The worlds we explored.
        </p>

        <!-- Button and statistics -->
        <div class="mt-8 lg:mt-16 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">

          <!-- Explore button -->
          <a
            href="#rankings"
            class="btn btn-primary btn-md mt-6 lg:btn-lg gap-3 self-start shrink-0"
          >
            Explore the rankings

            <font-awesome-icon
              icon="arrow-right"
              aria-hidden="true"
            />
          </a>

          <!-- Statistics -->
          <div class="stats bg-transparent shadow-none">

            <div class="stat">
              <div class="stat-value text-2xl sm:text-3xl lg:text-5xl">
                {{ categories.length }}
              </div>
              <div class="stat-desc text-xs sm:text-sm lg:text-base">
                Categories
              </div>
            </div>

            <div class="stat">
              <div class="stat-value text-2xl sm:text-3xl lg:text-5xl">
                {{ total }}
              </div>
              <div class="stat-desc text-xs sm:text-sm lg:text-base">
                Selections
              </div>
            </div>

            <div class="stat">
              <div class="stat-value text-2xl sm:text-3xl lg:text-5xl">
                {{ year }}
              </div>
              <div class="stat-desc text-xs sm:text-sm lg:text-base">
                Year in review
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  </section>
</template>
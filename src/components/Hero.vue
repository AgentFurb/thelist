<script setup>
import { computed } from 'vue'

const props = defineProps({
  year: {
    type: Number,
    required: true,
  },
  categories: {
    type: Array,
    required: true,
  },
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
  <section
    class="relative overflow-hidden bg-base-100
           lg:min-h-[calc(100svh-5rem)]"
  >
    <!-- Background -->
    <div
      class="pointer-events-none absolute inset-0 hero-glow"
      aria-hidden="true"
    ></div>

    <!-- Container -->
    <div
      class="hero-content-container relative mx-auto w-full max-w-7xl
             px-4 py-12
             sm:px-6 sm:py-16
             md:py-20
             lg:px-8 lg:py-24
             xl:py-28"
    >
      <div class="max-w-6xl">

        <!-- Badge -->
        <div
          class="badge badge-primary badge-outline
                 mb-6 px-3 py-4 text-xs
                 sm:mb-8 sm:px-4"
        >
          THE ANNUAL CULTURE EDIT
        </div>

        <!-- Heading -->
        <h1
          class="font-black tracking-tighter leading-[0.95]
                 text-[clamp(3.5rem,12vw,5rem)]
                 sm:text-7xl
                 md:text-8xl
                 lg:text-9xl
                 xl:text-[10rem]
                 2xl:text-[12rem]"
        >
          BEST OF<br />

          <span class="brand-gradient">
            {{ year }}.
          </span>
        </h1>

        <!-- Introduction -->
        <p
          class="mt-6 max-w-3xl
                 text-base leading-relaxed
                 text-base-content/65
                 sm:mt-8 sm:text-lg
                 md:text-xl
                 lg:mt-12 lg:text-2xl
                 xl:text-3xl"
        >
          The stories we watched. The music we loved.
          The worlds we explored.
        </p>

        <!-- Button and statistics -->
        <div
          class="mt-8 flex flex-col gap-8
                 sm:mt-10
                 lg:mt-16 lg:flex-row lg:items-center
                 lg:gap-10 xl:gap-12"
        >
          <!-- Button -->
          <a
            href="#rankings"
            class="btn btn-primary btn-md
                   w-fit shrink-0 gap-3
                   sm:btn-lg"
          >
            Explore the rankings

            <font-awesome-icon
              icon="arrow-right"
              aria-hidden="true"
            />
          </a>

          <!-- Statistics -->
          <div
            class="grid w-full grid-cols-3 gap-2
                   sm:max-w-xl sm:gap-6
                   lg:max-w-2xl"
          >
            <div class="min-w-0">
              <div
                class="text-2xl font-black
                       sm:text-3xl lg:text-5xl"
              >
                {{ categories.length }}
              </div>
              <div
                class="mt-1 text-xs text-base-content/60
                       sm:text-sm lg:text-base"
              >
                Categories
              </div>
            </div>

            <div class="min-w-0">
              <div
                class="text-2xl font-black
                       sm:text-3xl lg:text-5xl"
              >
                {{ total }}
              </div>
              <div
                class="mt-1 text-xs text-base-content/60
                       sm:text-sm lg:text-base"
              >
                Selections
              </div>
            </div>

            <div class="min-w-0">
              <div
                class="text-2xl font-black
                       sm:text-3xl lg:text-5xl"
              >
                {{ year }}
              </div>
              <div
                class="mt-1 text-xs text-base-content/60
                       sm:text-sm lg:text-base"
              >
                Year in review
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
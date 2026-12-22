<script setup>
import Covers from '@/components/Covers.vue'

// Data passed from App.vue
defineProps({
  category: {
    type: Object,
    required: true,
  },

  item: {
    type: Object,
    required: true,
  },

  year: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <article class="relative mb-12 pt-8 lg:pt-10">
    <!-- Main featured card -->
    <div
      class="relative rounded-3xl border border-primary/30
             bg-base-100 shadow-xl shadow-primary/5"
    >
      <div
        class="flex flex-col lg:flex-row
               items-center lg:items-stretch
               gap-0 lg:gap-12
               px-6 pb-8 lg:px-10 lg:pb-10"
      >
        <!-- LEFT: POSTER -->
        <div
          class="aura text-primary relative z-10 w-full max-w-70
                 shrink-0 lg:w-[320px] lg:max-w-none
                 -mt-8 lg:-mt-10"
        >
          <div
            class="relative aspect-2/3
                   overflow-hidden rounded-2xl
                   border-2 border-primary/40
                   shadow-2xl shadow-primary/20"
          >
            <Covers
              :src="item.coverImage"
              :alt="`${item.title} cover artwork`"
              :icon="category.icon"
              featured
            />
          </div>

          <!-- NUMBER ONE BADGE -->
          <div
            class="absolute top-4 left-4 z-20
                   flex items-center gap-2
                   rounded-xl border border-primary/60
                   bg-neutral px-4 py-2
                   text-neutral-content shadow-lg"
          >
            <font-awesome-icon
              icon="star"
              aria-hidden="true"
            />

            <span class="text-sm font-black">
              #1 OF {{ year }}
            </span>
          </div>
        </div>

        <!-- RIGHT: CONTENT -->
        <div
          class="flex min-w-0 flex-1 flex-col
                 justify-center
                 pt-8 lg:pt-10 lg:pb-0"
        >
          <!-- Eyebrow -->
          <p
            class="mb-4 text-xs font-bold uppercase
                   tracking-[0.3em] text-primary"
          >
            Editor's Pick
          </p>

          <!-- Title -->
          <h3
            class="text-4xl md:text-5xl
                   font-black leading-tight
                   tracking-tight text-base-content"
          >
            {{ item.title }}
          </h3>

          <!-- Metadata -->
          <div
            class="mt-6 flex flex-wrap items-center
                   gap-x-4 gap-y-3
                   text-sm md:text-base
                   text-base-content/70"
          >
            <!-- Category -->
            <span class="flex items-center gap-2">
              <font-awesome-icon
                :icon="['fas', category.icon]"
                class="text-primary"
                aria-hidden="true"
              />

              {{ category.type }}
            </span>

            <!-- Creator -->
            <span v-if="item.creator">
              <span class="font-semibold">
                {{ category.creatorLabel }}:
              </span>
              {{ item.creator }}
            </span>

            <!-- Release year -->
            <span v-if="item.releaseYear">
              {{ item.releaseYear }}
            </span>
          </div>

          <!-- Description -->
          <p
            v-if="item.description || category.description"
            class="mt-7 max-w-2xl text-lg
                   leading-relaxed text-base-content/65"
          >
            {{ item.description || category.description }}
          </p>

          <!-- Top pick badge -->
          <div class="mt-8">
            <span
              class="badge badge-primary badge-outline
                     px-4 py-3 font-semibold"
            >
              Top pick
            </span>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

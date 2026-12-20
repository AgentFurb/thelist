<script setup>
import Covers from '@/components/Covers.vue'

// Information required to display one ranking
defineProps({
  category: {
    type: Object,
    required: true,
  },

  item: {
    type: Object,
    required: true,
  },

  rank: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <article
    class="card bg-base-100 border border-base-300"
  >
    <div class="flex items-center gap-4 p-4">

      <!-- Ranking number -->
      <span
        class="text-3xl font-black text-base-content/30 w-10"
      >
        {{ String(rank).padStart(2, '0') }}
      </span>

      <!-- Cover image -->
      <CoverArtwork
        :src="item.coverImage"
        :alt="`${item.title} cover artwork`"
        :icon="category.icon"
      />

      <!-- Ranking information -->
      <div class="min-w-0 flex-1">

        <h3 class="font-bold">
          {{ item.title }}
        </h3>

        <p
          v-if="item.creator"
          class="text-sm text-base-content/70 mt-1"
        >
          {{ category.creatorLabel }}:
          {{ item.creator }}
        </p>

        <p
          v-if="item.releaseYear"
          class="text-xs text-base-content/50 mt-1"
        >
          {{ item.releaseYear }}
        </p>

      </div>

    </div>
  </article>
</template>
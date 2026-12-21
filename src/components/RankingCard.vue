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
  class="group card bg-base-100 border border-base-300
         transition-all duration-300 ease-out
         hover:-translate-y-1
         hover:border-primary
         hover:shadow-xl
         hover:shadow-primary/10
         cursor-default"
>
    <div class="flex items-center gap-5 p-5 md:p-6">

      <!-- Ranking number -->
      <span class="text-3xl md:text-4xl font-black text-base-content/30 w-12 shrink-0">
        {{ String(rank).padStart(2, '0') }}
      </span>

      <!-- Cover image -->
      <Covers
        :src="item.coverImage"
        :alt="`${item.title} cover artwork`"
        :icon="category.icon"
        :category="category.id"
       
      />

      <!-- Ranking information -->
      <div class="min-w-0 flex-1">

        <h3 class="font-bold text-lg md:text-xl leading-tight">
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
<script setup>
import Covers from '@/components/Covers.vue'

defineProps({
  category: Object,
  item: Object,
  year: Number,
})
</script>

<template>
  <article
    class="card lg:card-side bg-base-100 border border-base-300 overflow-hidden shadow-sm mb-8"
  >

    <!-- Featured cover -->
    <div class="lg:w-1/2 relative">

      <CoverArtwork
        :src="item.coverImage"
        :alt="`${item.title} cover artwork`"
        :icon="category.icon"
        featured
      />

      <span
        class="badge badge-neutral absolute top-6 left-6 gap-2"
      >
        <font-awesome-icon icon="star" />
        #1 OF {{ year }}
      </span>

    </div>

    <!-- Featured information -->
    <div class="card-body lg:w-1/2 justify-center p-8 lg:p-12">

      <!-- <p class="text-primary uppercase text-xs font-bold tracking-widest">
        My favorite
      </p> -->

      <h3 class="card-title text-3xl lg:text-5xl font-black my-4">
        {{ item.title }}
      </h3>

      <p v-if="item.creator">
        <strong>{{ category.creatorLabel }}:</strong>
        {{ item.creator }}
      </p>

      <p
        v-if="item.releaseYear"
        class="text-base-content/60"
      >
        Released {{ item.releaseYear }}
      </p>

      <p class="text-base-content/70 mt-5">
        {{ category.description }}
      </p>

      <div class="card-actions mt-6">
        <span class="badge badge-primary badge-outline">
          Top pick
        </span>
      </div>

    </div>

  </article>
</template>
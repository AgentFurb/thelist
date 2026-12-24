<script setup lang="ts">
import type { CategoryId, RankingCategory } from "../types/ranking";

// Props received from App.vue
defineProps<{
  categories: RankingCategory[];
  selected: CategoryId | "";
}>();

// Events emitted to App.vue
const emit = defineEmits<{
  select: [categoryId: CategoryId];
}>();
</script>
<template>
  <div
    id="categories"
    class="flex flex-wrap gap-3 mb-10"
    role="group"
    aria-label="Ranking categories"
  >
    <button
      v-for="category in categories"
      :key="category.id"
      type="button"
      class="btn gap-2 hover:border-primary"
      :class="selected === category.id ? 'btn-primary' : 'btn-outline'"
      :aria-pressed="selected === category.id"
      @click="emit('select', category.id)"
    >
      <font-awesome-icon :icon="['fas', category.icon]" aria-hidden="true" />

      {{ category.name }}
    </button>
  </div>
</template>

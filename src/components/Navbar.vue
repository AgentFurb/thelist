<script setup>
import { computed } from 'vue'
// Emits are handled by App.vue, keeping the navbar stateless.
const props=defineProps({theme:String})
const emit=defineEmits(['toggle-theme'])
const themeLabel=computed(()=>props.theme==='dark'?'Switch to light mode':'Switch to dark mode')
</script>
<template>
<header class="bg-base-100 border-b border-base-300"><div class="navbar max-w-7xl mx-auto px-4 lg:px-8 min-h-20">
  <div class="navbar-start"><a href="#" class="text-2xl font-black tracking-tight">THE<span class="text-violet-500">LIST.</span></a></div>
  <nav class="navbar-center hidden lg:flex" aria-label="Main navigation"><ul class="menu menu-horizontal gap-2 font-medium"><li><a href="#rankings">Rankings</a></li><li><a href="#categories">Categories</a></li><li><a href="#about">About</a></li></ul></nav>
  <div class="navbar-end gap-2"><label for="yearSelect" class="sr-only">Select year</label>
    <button type="button" class="btn btn-ghost btn-circle" :aria-label="themeLabel" @click="emit('toggle-theme')"><font-awesome-icon :icon="theme==='dark'?'sun':'moon'" class="text-lg" aria-hidden="true" /></button>
  </div>
</div></header>
</template>
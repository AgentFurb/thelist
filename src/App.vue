<script setup>
import About from './components/About.vue'
import Categories from './components/Categories.vue'
import Covers from './components/Covers.vue'
import Footer from './components/Footer.vue'
import Hero from './components/Hero.vue'
import Navbar from './components/Navbar.vue'
import RankingCard from './components/RankingCard.vue'
import RankingFeatured from './components/RankingFeatured.vue'

</script>

<template>
<div class="min-h-screen bg-base-200 text-base-content">
  <Navbar />
  <Hero />
  <main class="max-w-7xl mx-auto px-5 lg:px-8 py-20">
    <div class="text-violet-500 uppercase tracking-widest text-xs font-bold mb-4">THE RANKINGS</div>
    <h2 class="text-4xl md:text-5xl font-black tracking-tight mb-4">The definitive top tens.</h2>
    <p class="text-base-content/60 mb-8">Five categories. Ten favorites each. Explore the standout entertainment of 2026</p>
    <Categories />
    <!-- Item objects contain creator, release year, and cover image. -->
    <template>
      <RankingFeatured />
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RankingCard />
      </div>
    </template>
  </main>
  <About />
  <Footer />
</div>
</template>

<style scoped></style>

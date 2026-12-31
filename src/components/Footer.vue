<script setup lang="ts">
defineProps<{
  year: number;
}>();

interface SocialLink {
  name: string;
  icon: string | [string, string];
  url: string;
}

const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    icon: ['fab', 'github'],
    url: 'https://github.com/AgentFurb',
  },
  {
    name: 'Instagram',
    icon: ['fab', 'instagram'],
    url: 'https://www.instagram.com/Agent_Furb',
  },
  {
    name: 'Bluesky',
    icon: ['fab', 'bluesky'],
    url: 'https://bsky.app/profile/agentfurb.bsky.social',
  },
  {
    name: 'Letterboxd',
    icon: ['fab', 'letterboxd'],
    url: 'https://letterboxd.com/Agent_Furb',
  },
  {
    name: 'Goodreads',
    icon: ['fab', 'goodreads-g'],
    url: 'https://www.goodreads.com/user/show/109120240-agent-furb',
  },
  {
    name: 'Twitter',
    icon: ['fab', 'twitter'],
    url: 'https://www.twitter.com/Agent_Furb',
  },
];
</script>
<template>
  <footer class="bg-base-200 border-t border-base-300">
    <div class="max-w-7xl mx-auto px-5 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <a href="#" class="text-2xl font-black tracking-tight"
            >THE<span class="text-primary">LIST.</span></a
          >
          <p class="text-base-content/70 text-sm mt-3">
            A personal year in culture.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <h3 class="font-bold mb-4">Explore</h3>
          <div class="flex flex-col items-start gap-3">
            <a href="#rankings" class="link link-hover">Rankings</a>
            <a href="#categories" class="link link-hover">Categories</a>
            <a href="#about" class="link link-hover">About</a>
          </div>
        </nav>
        <nav aria-label="Social media">
          <h3 class="font-bold mb-4">Follow me</h3>
          <div class="flex flex-wrap gap-2">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline hover:border-primary btn-sm gap-2"
              :aria-label="`Visit ${social.name}`"
            >
              <font-awesome-icon :icon="social.icon" aria-hidden="true" />
              {{ social.name }}
            </a>
          </div>
        </nav>
      </div>
      <div
        class="border-t border-base-300 mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-sm text-base-content/70"
      >
        <p>© {{ year }} THE LIST.</p>
        <p>Made by Ferdy. with Vue 3 &amp; TailwindCSS</p>
      </div>
    </div>
  </footer>
</template>

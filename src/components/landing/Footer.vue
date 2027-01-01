<script setup lang="ts">
import { footer } from '@/data/content.pt-BR'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border bg-background">
    <div class="container mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:items-center md:justify-between">
      <div>
        <a href="/" class="mb-2 inline-block">
          <img :src="footer.logo.src" :alt="footer.logo.alt" class="h-24 w-auto" />
        </a>
        <p class="max-w-sm leading-relaxed text-muted-foreground">{{ footer.tagline }}</p>
        <p class="mt-4 text-sm text-muted-foreground">{{ footer.copyright(currentYear) }}</p>
      </div>
      <ul class="space-y-3">
        <li v-for="link in footer.links" :key="link.label">
          <a :href="link.href" class="inline-block py-1 text-sm text-muted-foreground transition-colors hover:text-brand-blue">{{ link.label }}</a>
        </li>
      </ul>
    </div>
  </footer>
</template>

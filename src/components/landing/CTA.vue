<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { cta, hero } from '@/data/content.pt-BR'
</script>

<template>
  <section class="bg-brand-blue py-20 lg:py-32">
    <div class="container mx-auto max-w-4xl px-4 text-center">
      <h2 class="mb-4 text-balance text-3xl font-bold tracking-tight text-brand-blue-light md:text-4xl lg:text-5xl">
        {{ cta.title }}
      </h2>
      <p class="mx-auto mb-8 max-w-2xl text-pretty text-lg leading-relaxed text-brand-blue-light">
        {{ cta.description }}
      </p>
      <div class="flex flex-col justify-center gap-4 sm:flex-row">
        <a
          :href="hero.offers.href"
          class="inline-flex items-center justify-center rounded-md bg-brand-blue-light px-8 py-3 text-base font-medium text-brand-blue transition-colors hover:bg-white"
        >
          {{ hero.offers.label }}
          <ArrowRight class="ml-2 h-4 w-4" aria-hidden="true" />
        </a>
        <a
          :href="hero.test.href"
          class="inline-flex items-center justify-center rounded-md border border-brand-blue-light px-8 py-3 text-base font-medium text-brand-blue-light transition-colors hover:bg-white/10"
        >
          {{ hero.test.label }}
        </a>
      </div>
    </div>
  </section>
</template>

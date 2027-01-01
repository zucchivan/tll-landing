<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { hero } from '@/data/content.pt-BR'
</script>

<template>
  <section class="relative isolate overflow-hidden bg-brand-blue-light py-20 lg:py-32">
    <div class="absolute right-0 top-0 -z-10 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/4 rounded-full bg-brand-blue/10 blur-3xl" />
    <div class="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] -translate-x-1/3 translate-y-1/4 rounded-full bg-brand-pink/10 blur-3xl" />

    <div class="container mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
      <div class="flex flex-col gap-6">
        <p class="w-fit rounded-full bg-brand-blue/10 px-4 py-2 text-sm font-medium text-brand-blue">{{ hero.badge }}</p>
        <h1 class="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
          {{ hero.title }} <span class="text-brand-pink">{{ hero.titleHighlight }}</span>
        </h1>
        <p class="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">{{ hero.description }}</p>
        <div class="flex flex-col gap-4 sm:flex-row">
          <a
            :href="hero.offers.href"
            class="inline-flex items-center justify-center rounded-md bg-brand-pink px-8 py-3 text-base font-medium text-brand-blue-light transition-colors hover:bg-brand-pink-dark"
          >
            {{ hero.offers.label }}
            <ArrowRight class="ml-2 h-4 w-4" aria-hidden="true" />
          </a>
          <a
            :href="hero.test.href"
            class="inline-flex items-center justify-center rounded-md border border-brand-blue px-8 py-3 text-base font-medium text-brand-blue transition-colors hover:bg-brand-blue/10"
          >
            {{ hero.test.label }}
          </a>
        </div>
      </div>

      <div class="overflow-hidden rounded-3xl shadow-2xl">
        <img :src="hero.photo.src" :alt="hero.photo.alt" class="h-auto w-full object-cover" />
      </div>
    </div>
  </section>
</template>

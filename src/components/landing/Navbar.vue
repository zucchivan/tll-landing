<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { brand, navLinks, signIn } from '@/data/content.pt-BR'

const mobileMenuOpen = ref(false)
</script>

<template>
  <header class="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div class="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
      <a href="/" class="flex items-center">
        <span class="text-xl font-bold tracking-tight text-brand-pink">{{ brand.name }}</span>
      </a>

      <nav class="hidden items-center gap-8 md:flex">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" class="text-sm font-medium text-muted-foreground transition-colors hover:text-brand-blue">
          {{ link.label }}
        </a>
        <a :href="signIn.href" class="rounded-md border border-brand-blue px-4 py-2 text-sm font-medium text-brand-blue transition-colors hover:bg-brand-blue/10">
          {{ signIn.label }}
        </a>
      </nav>

      <button
        type="button"
        class="p-2 md:hidden"
        :aria-label="mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'"
        :aria-expanded="mobileMenuOpen"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <X v-if="mobileMenuOpen" class="h-6 w-6" aria-hidden="true" />
        <Menu v-else class="h-6 w-6" aria-hidden="true" />
      </button>
    </div>

    <nav v-if="mobileMenuOpen" class="container mx-auto flex flex-col border-t px-4 py-2 md:hidden">
      <a v-for="link in [...navLinks, signIn]" :key="link.href" :href="link.href" class="py-3 font-medium text-muted-foreground transition-colors hover:text-brand-blue" @click="mobileMenuOpen = false">
        {{ link.label }}
      </a>
    </nav>
  </header>
</template>

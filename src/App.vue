<script setup lang="ts">
import Navbar from './components/landing/Navbar.vue'
import Hero from './components/landing/Hero.vue'
import FeatureGrid from './components/landing/FeatureGrid.vue'
import CTA from './components/landing/CTA.vue'
import Footer from './components/landing/Footer.vue'
</script>

<template>
  <div class="min-h-screen">
    <Navbar />
    <main>
      <Hero />
      <FeatureGrid />
      <CTA />
    </main>
    <Footer />
  </div>
</template>

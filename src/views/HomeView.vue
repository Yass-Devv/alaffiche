<script setup>
import { films } from '@/assets/arena-lapraille.js'
import FilmCard from '@/components/FilmCard.vue'
</script>

<template>
  <main class="container page">
    <section class="film-grid">
      <FilmCard
        v-for="film in films"
        :key="film.id"
        :film="film"
      />
    </section>
  </main>
</template>
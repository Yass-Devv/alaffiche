<script setup>
import { films } from '@/assets/arena-lapraille.js'
import FilmList from '@/components/FilmList.vue'
</script>

<template>
  <main class="container page">
    <FilmList :films="films" />
  </main>
</template>
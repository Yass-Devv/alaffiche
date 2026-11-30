<script setup>
import FilmCard from './FilmCard.vue'

defineProps({
  films: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="film-list">
    <FilmCard
      v-for="film in films"
      :key="film.id"
      :film="film"
    />
  </div>
</template>
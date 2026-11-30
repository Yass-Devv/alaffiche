<script setup>
import { useSelectionStore } from '@/stores/selection.js'
import FilmCard from '@/components/FilmCard.vue'

const selectionStore = useSelectionStore()
</script>

<template>
  <div>
    <h1>Ma sélection</h1>

    <div v-if="selectionStore.selectedFilms.length > 0" class="film-list">
      <FilmCard
        v-for="film in selectionStore.selectedFilms"
        :key="film.id"
        :film="film"
      />
    </div>

    <p v-else class="empty-state">
      Votre sélection est vide pour le moment.
    </p>
  </div>
</template>
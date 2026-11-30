<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  film: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <RouterLink :to="`/film/${film.id}`" class="film-card">
    <img
      :src="film.imageURL"
      :alt="film.titre"
      class="film-card__poster"
    />

    <div class="film-card__body">
      <h2 class="film-card__title">{{ film.titre }}</h2>

      <!-- Affiche uniquement si le film possède un titre original -->
      <p v-if="film.titreOriginal" class="film-card__original">
        {{ film.titreOriginal }}
      </p>

      <p class="film-card__meta">{{ film.duree }} min</p>
      <!-- la boucle permet de parcourir de gauceh a droite et donner les films qui ont un genre -->
      <div v-if="film.genre?.length" class="tags">
        <span v-for="(g, index) in film.genre" :key="index" class="tag">
          {{ g }}
        </span>
      </div>
    </div>
  </RouterLink>
</template>
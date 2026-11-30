<script setup>
import { ref, computed } from 'vue'
import FilmCard from './FilmCard.vue'

const props = defineProps({
  films: {
    type: Array,
    required: true
  }
})

// 1. La variable réactive pour le texte tapé
const recherche = ref('')

// 2. La liste filtrée calculée en temps réel
const filmsFiltres = computed(() => {
  const terme = recherche.value.trim().toLowerCase() // supprimer espqce et mettre tout en miniscule

  // Si l'utilisateur n'a rien écrit, on renvoie tous les films reçus en props
  if (!terme) {
    return props.films
  }

  // Sinon, on filtre le tableau
  return props.films.filter((film) => {
    const titreMatch = film.titre?.toLowerCase().includes(terme)
    const originalMatch = film.titreOriginal?.toLowerCase().includes(terme)

    return titreMatch || originalMatch
  })
})
</script>

<template>
  <div>
    <!-- Champ de filtre -->
    <div class="filter-bar">
      <input
        v-model="recherche"
        type="search"
        placeholder="Rechercher un film par titre ou titre original..."
      />
    </div>

    <!-- Grille des films filtrés -->
    <section class="film-list">
      <FilmCard
        v-for="film in filmsFiltres"
        :key="film.id"
        :film="film"
      />
    </section>
  </div>
</template>
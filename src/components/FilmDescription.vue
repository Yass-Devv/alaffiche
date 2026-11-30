<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { films } from '@/assets/arena-lapraille.js'
import { useSelectionStore } from '@/stores/selection.js'

// Récupère l'accès à l'URL active
const route = useRoute()
const selectionStore = useSelectionStore()

// Recherche le film correspondant à l'id présent dans l'URL
const film = computed(() => {
  return films.find((item) => String(item.id) === String(route.params.id))
})

// Vérifie si le film est déjà dans la sélection
const estSelectionne = computed(() => {
  return film.value && selectionStore.selectedFilms.some((f) => f.id === film.value.id)
})

function basculerSelection() {
  if (estSelectionne.value) {
    selectionStore.removeFilm(film.value.id)
  } else {
    selectionStore.addFilm(film.value)
  }
}
</script>

<template>
  <main class="container page">
    <!-- Si le film a été trouvé  alors -->
    <section v-if="film" class="film-detail">
      <img
        :src="film.imageURL"
        :alt="film.titre"
        class="film-detail__poster"
      />

      <div class="film-detail__content">
        <h1>{{ film.titre }}</h1>

        <button
          type="button"
          class="btn"
          :class="estSelectionne ? 'btn-outline' : 'btn-primary'"
          @click="basculerSelection"
        >
          {{ estSelectionne ? 'Retirer de ma sélection' : 'Ajouter à ma sélection' }}
        </button>

        <p v-if="film.titreOriginal" class="film-card__original">
          {{ film.titreOriginal }}
        </p>

        <div class="tags">
          <span v-if="film.ageLegal" class="tag tag--age">{{ film.ageLegal }}</span>
          <span v-if="film.duree" class="tag">{{ film.duree }} min</span>
          <span v-if="film.langue" class="tag">{{ film.langue }}</span>
          <span v-for="(g, index) in film.genre" :key="index" class="tag">
            {{ g }}
          </span>
        </div>

        <p v-if="film.description" class="film-detail__description">
          {{ film.description }}
        </p>

        <div v-if="film.seances?.length">
          <h2>Séances</h2>
          <ul class="seances">
            <li v-for="(seance, index) in film.seances" :key="index" class="seance">
              <span class="seance__heure">{{ seance }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- sinon si ya aucun film ne correspond à cet identifiant -->
     
    <p v-else class="empty-state">
      Aucun film ne correspond à cet identifiant.
    </p>
  </main>
</template>
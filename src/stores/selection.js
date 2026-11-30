import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSelectionStore = defineStore('selection', () => {
  const selectedFilms = ref([])

  function addFilm(film) {
    if (!selectedFilms.value.some((f) => f.id === film.id)) {
      selectedFilms.value.push(film)
    }
  }

  function removeFilm(filmId) {
    selectedFilms.value = selectedFilms.value.filter((f) => f.id !== filmId)
  }

  return { selectedFilms, addFilm, removeFilm }
})
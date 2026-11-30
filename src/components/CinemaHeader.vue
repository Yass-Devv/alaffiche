<script setup>
import { ref, computed } from 'vue';
import { RouterLink } from 'vue-router';

// variables reactif du noms qui change en fonction du prénom
const firstName = ref('Yassin');
const cinemaName = ref('LaPraille');

//variable computed qui retourne le nom complet du cinéma et qui change en fonction du prénom qui est recalculer a chaque fois 
const fullCinemaName = computed(() => `nom du cinema : ${cinemaName.value} et le nom de l'utilisateur : ${firstName.value}`)
</script>

<template>
  <header class="cinema-header">
    <div class="cinema-header__inner">
      <h1 class="cinema-header__title">{{ fullCinemaName }}</h1>
      <nav class="nav">
        <RouterLink to="/">Accueil</RouterLink>
        <RouterLink to="/acces">Accès au cinéma</RouterLink>
        <RouterLink to="/selection">Sélection</RouterLink>
      </nav>
    </div>
  </header>
</template>
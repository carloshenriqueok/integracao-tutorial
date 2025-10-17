<script setup>
import { defineProps, onMounted } from 'vue';
import { useTvShowStore } from '@/stores/tvShows'
const tvShowStore = useTvShowStore();

const props = defineProps({
  tvShowId: {
    type: Number,
    required: true,
  },
});

onMounted(async () => {
  await tvShowStore.getTvShowDetail(props.tvShowId);
})

</script>

<template>
  <section>
    <div class="main">
      <div class="content">
        <img
          :src="`https://image.tmdb.org/t/p/w185${tvShowStore.currentTvShow.poster_path}`"
          :alt="tvShowStore.currentTvShow.name"
        />

        <div class="details">
          <h1>Programa de TV: {{ tvShowStore.currentTvShow.name }}</h1>
          <p>{{ tvShowStore.currentTvShow.tagline }}</p>
          <p>{{ tvShowStore.currentTvShow.overview }}</p>
          <p>Número de temporadas: {{ tvShowStore.currentTvShow.number_of_seasons }}</p>
          <p>Avaliação: {{ tvShowStore.currentTvShow.vote_average }}</p>
        </div>
      </div>
    </div>

    <p class="production-title">Produtoras</p>
    <div class="companies">
      <template
        v-for="company in tvShowStore.currentTvShow.production_companies"
        :key="company.id"
      >
        <img
          v-if="company.logo_path"
          :src="`https://image.tmdb.org/t/p/w92${company.logo_path}`"
          :alt="company.name"
        />
        <p v-else>{{ company.name }}</p>
      </template>
    </div>
  </section>
</template>

<style scoped>

  section{
    padding: 2rem;
  }

  .companies {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 1rem;
  }

  .production-title{
    margin-top: 1rem;
    font-size: 1.5rem;
    font-weight: bold;
  }
</style>

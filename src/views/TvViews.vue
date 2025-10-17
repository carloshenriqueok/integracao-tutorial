<script setup>
import { ref, onMounted } from 'vue'
import { useGenreStore } from '@/stores/genre';
import api from '@/plugins/api'
import Loading from 'vue-loading-overlay'
import { useRouter } from 'vue-router';
const router = useRouter();

const genreStore = useGenreStore();
const tvSeries = ref([]);

const isLoading = ref(false);
const formatDate = (date) => new Date(date).toLocaleDateString('pt-BR')

const listTvShows = async (genreId) => {
  genreStore.setCurrentStateId(genreId);
  let response = await api.get('discover/tv', {
    params: {
      with_genres: genreId,
      language: 'pt-BR',
    }
  });
  console.log(response.data.results);
  tvSeries.value = response.data.results
};

function openTvShow(tvShowId) {
  router.push({name: 'TvShowDetail', params: { tvShowId }})
}

onMounted(async () => {
  isLoading.value = true
  await genreStore.getAllGenres('tv')
  isLoading.value = false
})
</script>

<template>
  <section>
    <h1>Genêro de Programas de TV</h1>
    <ul class="genre-list">
      <li
        v-for="genre in genreStore.genres"
        :key="genre.id"
        @click="listTvShows(genre.id)"
        class="genre-item"
        :class="{active: genre.id === genreStore.currentStateId}"
        >
        {{ genreStore.getGenreName(genre.id) }}
      </li>
    </ul>
    <Loading v-model:active="isLoading" is-full-page=""/>
  </section>
  <section class="serie-list">
    <div
      v-for="serie in tvSeries"
      :key="serie.id"
      class="serie-card"
      >
      <img
        :src="`https://image.tmdb.org/t/p/w500/${serie.poster_path}`"
        @click="openTvShow(serie.id)"
        :alt="serie.name">
      <div class="tv-details">
        <p class="tv-title">{{ serie.name }}</p>
        <p class="tv-release-date">{{ formatDate(serie.first_air_date )}}</p>
        <p class="tv-genres">
          <span
            v-for="genre_id in serie.genre_ids"
            :key="genre_id"
            @click="listTvShows(genre_id)"
            :class="{active: genre_id === genreStore.currentStateId}"
            >{{ genreStore.getGenreName(genre_id) }}
          </span>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>

/* ========================
    LISTAGEM DE GÊNEROS
  ========================= */

h1 {
  margin: 1rem 2rem;
}

.genre-list {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 2rem;
  list-style: none;
  padding: 0;
}

.genre-item {
  background-color: #387250;
  border-radius: 1rem;
  padding: 0.5rem 1rem;
  color: #fff;
}

.genre-item:hover {
  cursor: pointer;
  background-color: #4e9e5f;
  box-shadow: 0 0 0.5rem #387250;
}

.serie-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  padding: 2rem;
}

.serie-card {
  width: 15rem;
  height: 30rem;
  border-radius: 0.5rem;
  overflow: hidden;
  box-shadow: 0 0 0.5rem #000;
  cursor: pointer;
  transition: .3s;
}

.serie-card:hover {
  scale: 1.01;
  transition: .3s;
}

.serie-card img {
  width: 100%;
  height: 20rem;
  border-radius: 0.5rem;
  box-shadow: 0 0 0.5rem #000;
}

.tv-details {
  padding: 0 0.5rem;
}

.tv-title {
  font-size: 1.1rem;
  font-weight: bold;
  line-height: 1.3rem;
  height: 3.2rem;
}

.tv-genres {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 0.2rem;
}

.tv-genres span {
  background-color: #748708;
  border-radius: 0.5rem;
  padding: 0.2rem 0.5rem;
  color: #fff;
  font-size: 0.8rem;
  font-weight: bold;
}

.tv-genres span:hover {
  cursor: pointer;
  background-color: #455a08;
  box-shadow: 0 0 0.5rem #748708;
}

.active {
  background-color: #67b086;
  font-weight: bold;
}

.tv-genres span.active {
  background-color: #abc322;
  font-weight: bold;
  color: #000;
}

</style>

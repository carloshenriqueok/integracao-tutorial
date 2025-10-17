import { computed, reactive } from "vue";
import { defineStore } from "pinia";
import api from "@/plugins/api";


export const useGenreStore = defineStore('genre', () => {
  const state = reactive({
    genres: [],
    currentStateId: null,
  });

  const genres = computed(() => state.genres);
  const getGenreName = (id) => state.genres.find((genre) => genre.id === id).name;
  const currentStateId = computed(() => state.currentStateId);
  const setCurrentStateId = (genreId) => { state.currentStateId = genreId; };

  const getAllGenres = async(type) => {
    const response = await api.get(`genre/${type}/list?language=pt-BR`);
    state.genres = response.data.genres;
  };
  return { genres, getAllGenres, getGenreName, currentStateId, setCurrentStateId }
});


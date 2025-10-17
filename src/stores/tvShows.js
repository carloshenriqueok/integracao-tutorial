import { reactive, computed } from "vue";
import { defineStore } from "pinia";
import api from "@/plugins/api";

export const useTvShowStore = defineStore('tvShow', () => {
  const state = reactive({
    currentTvShow: {},
  });

  const currentTvShow = computed(() => state.currentTvShow);
  const getTvShowDetail = async(tvShowId) => {
    const response = await api.get(`tv/${tvShowId}`)
    state.currentTvShow = response.data;
  }

  return { currentTvShow, getTvShowDetail };
})

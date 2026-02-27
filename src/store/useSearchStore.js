import { defineStore } from "pinia";

export const useSearchStore = defineStore("search", {
  state: () => {
    return {
      keyword: "",
    };
  },
  actions: {
    setKeyword(payload) {
      this.keyword = payload;
    },
  },
});

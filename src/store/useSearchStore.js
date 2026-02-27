import { defineStore } from "pinia";

export const useSearchStore = defineStore("search", {
  // 전역 상태
  state: () => {
    return {
      keyword: "",
    };
  },
  //
  // 상태 변경 함수
  actions: {
    setKeyword(payload) {
      this.keyword = payload;
    },
  },
  //
});

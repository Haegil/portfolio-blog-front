<template>
  <header>
    <h1>Haegil's Blog</h1>
    <div>
      <input v-model="keyword" type="text" />
      <button type="button" @click="onSearch">검색</button>
    </div>
    <router-link to="/write">글쓰기</router-link>
    <router-link to="/login">로그인</router-link>
  </header>
</template>

<script>
import { useSearchStore } from "../../../store/useSearchStore.js";

export default {
  name: "HomeHeader",
  //   상태
  data() {
    return {
      keyword: "",
    };
  },
  //
  //   메서드
  methods: {
    onSearch() {
      if (this.keyword.trim()) {
        const searchStore = useSearchStore();
        searchStore.setKeyword(this.keyword);
        this.$router.push(`/search/${this.keyword}`);
      } else {
        alert("검색어를 입력해주세요.");
      }
    },
  },
  //
};
</script>

<style scoped>
header {
  border: 1px solid black;
}
</style>

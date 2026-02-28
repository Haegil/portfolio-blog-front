<template>
  <header>
    <h1>Haegil's Blog</h1>
    <div>
      <input v-model="keyword" type="text" />
      <button type="button" @click="onSearch">검색</button>
    </div>
    <router-link to="/write">글쓰기</router-link>
    <router-link to="/admin" v-if="role === 'ADMIN'">ADMIN</router-link>
    <router-link to="/login" v-else>로그인</router-link>
  </header>
</template>

<script>
import { useSearchStore } from "../../../store/useSearchStore.js";
import { http } from "../../../http/http.js";

export default {
  name: "HomeHeader",
  //   상태
  data() {
    return {
      keyword: "",
      role: false,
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
  //   마운트시
  async mounted() {
    const response = await http.get("/api/request/auth/me", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    console.log(response);
    const data = response.data;
    if (data.success) {
      this.role = data.data.role;
    }
  },
  //
};
</script>

<style scoped>
header {
  border: 1px solid black;
}
</style>

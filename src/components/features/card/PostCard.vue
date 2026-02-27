<template>
  <article v-for="post in posts" :key="post.id">
    <img src="#" alt="#" />
    <p>{{ post.title }}</p>
    <p>{{ post.blocks[0].content }}</p>
  </article>
</template>

<script>
import { http } from "../../../http/http.js";

export default {
  name: "PostCard",
  // 상태
  data() {
    return {
      posts: [],
    };
  },
  //
  // 메서드
  methods: {
    async fetchPosts() {
      let url = "/api/post/all";
      if (this.$route.params.keyword) {
        url = `/api/search/title?keyword=${this.$route.params.keyword}`;
      } else if (this.$route.params.category) {
        url = `/api/post/category?category=${this.$route.params.category}`;
      }

      const response = await http.get(url);
      this.posts = response.data;
    },
  },
  //
  // 마운트시
  async mounted() {
    await this.fetchPosts();
  },
  //
};
</script>

<style scoped></style>

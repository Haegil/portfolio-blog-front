<template>
  <main>
    <PostListHeader></PostListHeader>
    <PostCard></PostCard>
    <PostListNav></PostListNav>
  </main>
</template>

<script>
import PostCard from "../../features/card/PostCard.vue";
import PostListHeader from "../../features/categoryMain/PostListHeader.vue";
import PostListNav from "../../features/categoryMain/PostListNav.vue";

export default {
  name: "CategoryMain",
  components: {
    PostCard,
    PostListHeader,
    PostListNav,
  },
  //
};
</script>

<style scoped>
main {
  border: 1px solid black;
}
</style>

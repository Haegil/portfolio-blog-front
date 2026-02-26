<!--TODO: 블록으로 된 게시물의 컨텐츠 요청 및 렌더링-->

<template>
  <main>
    <PostHeader></PostHeader>
    <hr />
    <PostContent></PostContent>
    <hr />
    <PostNav></PostNav>
  </main>
</template>

<script>
import PostHeader from "../../features/post/PostHeader.vue";
import PostContent from "../../features/post/PostContent.vue";
import PostNav from "../../features/post/PostNav.vue";

export default {
  name: "Post",
  components: {
    PostHeader,
    PostContent,
    PostNav,
  },
};
</script>

<style scoped></style>

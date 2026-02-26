<template>
  <article>
    <h1>{{ $route.params.category }}</h1>
    <!--      전체글 조회-->
    <p>전체 글</p>
    <!--      페이징 처리-->
    <select>
      <option>10</option>
      <option>30</option>
      <option>50</option>
    </select>
  </article>
</template>

<script>
export default {
  name: "CatMainHeader",
};
</script>

<style scoped></style>

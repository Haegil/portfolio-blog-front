<template>
  <header>
    <h1>Haegil's Blog</h1>
    <div>
      <input type="text" />
      <button>검색</button>
    </div>
    <router-link to="/login">로그인</router-link>
  </header>
</template>

<script>
export default {
  name: "HomeHeader",
};
</script>

<style scoped>
header {
  border: 1px solid black;
}
</style>

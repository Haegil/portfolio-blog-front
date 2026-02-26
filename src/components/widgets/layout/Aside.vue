<template>
  <aside>
    <!--    router-link로 교체-->
    <h3>전체보기</h3>
    <!--    서버에 요청-->
    <h4>언어</h4>
    <ul>
      <li>javascript</li>
      <li>java</li>
    </ul>
    <h4>프레임워크/라이브러리</h4>
    <ul>
      <li>react</li>
      <li>spring-boot</li>
      <li>vue</li>
      <li>expressjs</li>
      <li>pinia/redux-toolkit</li>
    </ul>
  </aside>
</template>

<script>
export default {
  name: "Aside",
};
</script>

<style scoped>
aside {
  border: 1px solid black;
}
</style>

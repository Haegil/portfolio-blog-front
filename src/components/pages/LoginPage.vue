<template>
  <form action="#" method="post">
    <div>
      <div>
        <label for="email">이메일:</label>
        <input id="email" type="email" />
      </div>
      <div>
        <label for="password">비밀번호:</label>
        <input id="password" type="password" />
      </div>
      <router-link to="/">뒤로가기</router-link>
      <button>로그인</button>
    </div>
  </form>
</template>

<script>
export default {
  name: "LoginPage",
};
</script>

<style scoped></style>

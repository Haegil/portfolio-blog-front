<template>
  <div>
    <div>
      <label for="email">이메일:</label>
      <input v-model="email" id="email" type="email" />
    </div>
    <div>
      <label for="password">비밀번호:</label>
      <input v-model="password" id="password" type="password" />
    </div>
    <router-link to="/">뒤로가기</router-link>
    <button type="button" @click="submitLogin">로그인</button>
  </div>
</template>

<script>
import { http } from "../../http/http.js";

export default {
  name: "LoginPage",
  data() {
    return {
      email: "",
      password: "",
    };
  },
  methods: {
    async submitLogin() {
      const response = await http.post("/api/request/auth/login", {
        email: this.email,
        password: this.password,
      });
      const token = response.data;
      console.log(token);
      localStorage.setItem("token", token.accessToken);
      alert(`로그인 되었습니다. data: ${token}`);
    },
  },
};
</script>

<style scoped></style>

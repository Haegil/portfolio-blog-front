<template>
  <div>
    <Header></Header>
    <router-view></router-view>
    <Aside></Aside>
    <Footer></Footer>
  </div>
</template>

<script>
import Header from "../widgets/layout/Header.vue";
import Footer from "../widgets/layout/Footer.vue";
import Aside from "../widgets/layout/Aside.vue";

export default {
  name: "HomePage",
  components: {
    Header,
    Footer,
    Aside,
  },
};
</script>

<style></style>

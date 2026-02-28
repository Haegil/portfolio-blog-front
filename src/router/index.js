import { createWebHistory, createRouter } from "vue-router";

import HomePage from "../components/pages/HomePage.vue";
import LoginPage from "../components/pages/LoginPage.vue";
import PostList from "../components/widgets/homePage/PostList.vue";
import Post from "../components/widgets/homePage/Post.vue";
import PostWritePage from "../components/pages/PostWritePage.vue";
import AdminPage from "../components/pages/AdminPage.vue";

const routes = [
  {
    path: "/",
    component: HomePage,
    children: [
      { path: "", component: PostList },
      { path: "category/:category", component: PostList },
      { path: "search/:keyword", component: PostList },
      { path: "post/:postId", component: Post },
    ],
  },
  { path: "/login", component: LoginPage },
  { path: "/write", component: PostWritePage },
  { path: "/admin", component: AdminPage },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

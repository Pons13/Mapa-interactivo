import { createRouter, createWebHistory } from "vue-router";
import Explore from "../views/Explore.vue";
import Place from "../views/Place.vue";

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Explore },
    { path: "/place/:id", component: Place, props: true },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
});

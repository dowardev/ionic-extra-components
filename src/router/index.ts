import { createRouter, createWebHistory } from "@ionic/vue-router";
import { RouteRecordRaw } from "vue-router";
import HomePage from "../views/HomePage.vue";
import ComponentsPage from "../views/ComponentsPage.vue";
import ButtonExpandComponent from "@/components/ButtonExpandComponent.vue";
import IntroComponent from "@/components/IntroComponent.vue";
import CardAlertComponent from "@/components/CardAlertComponent.vue";
import CardExpandOptions from "@/components/CardExpandOptions.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/home",
  },
  {
    path: "/home",
    name: "Home",
    component: HomePage,
  },
  {
    path: "/components",
    name: "ComponentsPage",
    component: ComponentsPage,
    children: [
      {
        path: "introduction",
        name: "IntroComponent",
        component: IntroComponent,
      },
      {
        path: "button-expand",
        name: "ButtonExpandComponent",
        component: ButtonExpandComponent,
      },
      {
        path: "card-alert",
        name: "CardAlertComponent",
        component: CardAlertComponent,
      },
      {
        path: "card-expand-options",
        name: "CardExpandOptions",
        component: CardExpandOptions,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;

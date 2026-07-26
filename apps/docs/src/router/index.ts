import { createRouter, createWebHistory } from "@ionic/vue-router";
import { RouteRecordRaw } from "vue-router";
import HomePage from "../views/HomePage.vue";
import ComponentsPage from "../views/ComponentsPage.vue";
import ButtonExpandComponent from "@/components/ButtonExpandComponent.vue";
import IntroComponent from "@/components/IntroComponent.vue";
import CardAlertComponent from "@/components/CardAlertComponent.vue";
import CardExpandOptions from "@/components/CardExpandOptions.vue";
import CardCodeDocPage from "@/components/CardCodeDocPage.vue";
import ListComponent from "@/components/ListComponent.vue";
import ActionSplitButtonComponent from "@/components/ActionSplitButtonComponent.vue";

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
    redirect: { name: "IntroComponent" },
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
      {
        path: "card-code",
        name: "CardCode",
        component: CardCodeDocPage,
      },
      {
        path: "list",
        name: "ListComponent",
        component: ListComponent,
      },
      {
        path: "action-split-button",
        name: "ActionSplitButtonComponent",
        component: ActionSplitButtonComponent,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;

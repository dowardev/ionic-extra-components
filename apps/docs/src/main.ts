import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

import { IonicVue } from "@ionic/vue";

/* Core CSS required for Ionic components to work properly */
import "@ionic/vue/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/vue/css/normalize.css";
import "@ionic/vue/css/structure.css";
import "@ionic/vue/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/vue/css/padding.css";
import "@ionic/vue/css/float-elements.css";
import "@ionic/vue/css/text-alignment.css";
import "@ionic/vue/css/text-transformation.css";
import "@ionic/vue/css/flex-utils.css";
import "@ionic/vue/css/display.css";

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* @import '@ionic/vue/css/palettes/dark.always.css'; */
/* @import '@ionic/vue/css/palettes/dark.class.css'; */
// import '@ionic/vue/css/palettes/dark.system.css';

/* highlight.js theme for syntax highlighting
 * See all available themes: https://github.com/highlightjs/cdn-release/tree/main/build/styles */
import 'highlight.js/styles/github.css'

/* Theme variables */
import "./theme/variables.css";

// i18n
import { createI18n } from "vue-i18n";
import es from "../i18n/es.json";
import en from "../i18n/en.json";
import pt from "../i18n/pt.json";
const i18n = createI18n({
  locale: "es",
  fallbackLocale: "en",
  messages: {
    en,
    es,
    pt,
  },
});
export default i18n;

import TranslationComponent, { provideI18n } from "@/controllers/translationController";
provideI18n(i18n);
const translationComponent = new TranslationComponent();
const languageSelected = translationComponent.getLanguage();
translationComponent.setLanguage({ lang: languageSelected });

const app = createApp(App).use(IonicVue).use(router).use(i18n);

router.isReady().then(() => {
  app.mount("#app");
});

<template>
  <ion-page>
    <ion-split-pane content-id="componentes-content" when="lg">
      <ion-menu
        menu-id="components-menu"
        content-id="componentes-content"
        style="--side-max-width: 340px"
      >
        <ion-header mode="ios" class="ion-no-border">
          <ion-toolbar>
            <ion-title> Ionic components </ion-title>
          </ion-toolbar>
        </ion-header>

        <ion-content>
          <!-- components list -->
          <ComponentsListComponent />
        </ion-content>
      </ion-menu>

      <div id="componentes-content" style="width: 100%">
        <ion-header class="ion-no-border" mode="ios">
          <ion-toolbar>
            <ion-buttons slot="start">
              <ion-menu-button
                menu="components-menu"
                :mode="platform"
              ></ion-menu-button>
            </ion-buttons>

            <ion-title>{{ pageTitle }}</ion-title>

            <ion-buttons slot="end">
              <ion-button
                v-if="showPlaygroundBtn"
                @click="togglePlayground"
                :color="showPlayground ? 'primary' : ''"
              >
                <ion-icon :icon="showPlayground ? codeSlashOutline : playOutline" slot="start" />
                {{ showPlayground ? getTranslation({ key: 'componentDocs.examples' }) : 'Playground' }}
              </ion-button>

              <ion-button
                href="https://gitlab.com/dowardev/ionic-components-page"
                target="blank"
              >
                <ion-icon :icon="logoGitlab"></ion-icon>
              </ion-button>

              <ion-button
                @click="
                  popoverTranslate.event = $event;
                  popoverTranslate.open = true;
                "
              >
                <ion-icon :icon="languageOutline"></ion-icon>
              </ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>

        <ion-content>
          <ion-row>
            <!-- contenido principal -->
            <ion-col style="height: 95dvh; overflow: auto">
              <ion-row style="display: flex; justify-content: center">
                <ion-col size="12" size-md="10" size-lg="7">
                  <!-- intro -->
                  <div v-if="$route.name === 'IntroComponent'">
                    <IntroComponent />
                  </div>

                  <!-- button expand -->
                  <div v-if="$route.name === 'ButtonExpandComponent'">
                    <ButtoneExpandComponent />
                  </div>

                  <!-- card alert -->
                  <div v-if="$route.name === 'CardAlertComponent'">
                    <CardAlertComponent />
                  </div>

                  <!-- card options expand -->
                  <div v-if="$route.name === 'CardExpandOptions'">
                    <CardExpandOptions />
                  </div>

                  <!-- card code -->
                  <div v-if="$route.name === 'CardCode'">
                    <CardCodeDocPage />
                  </div>

                  <!-- list component -->
                  <div v-if="$route.name === 'ListComponent'">
                    <ListComponent />
                  </div>

                  <!-- action split button -->
                  <div v-if="$route.name === 'ActionSplitButtonComponent'">
                    <ActionSplitButtonComponent />
                  </div>
                </ion-col>
              </ion-row>
            </ion-col>
          </ion-row>
        </ion-content>
      </div>
    </ion-split-pane>

    <!-- popovers -->
    <ion-popover
      :is-open="popoverTranslate.open"
      :event="popoverTranslate.event"
      @did-dismiss="popoverTranslate.open = false"
    >
      <ion-content>
        <CardOptionsExpand :expanded="cardLanguajeExpanded">
          <template #header>
            <ion-row
              style="cursor: pointer"
              class="ion-padding"
              @click="cardLanguajeExpanded = !cardLanguajeExpanded"
            >
              <ion-col size="10"> Lenguaje: </ion-col>
              <ion-col size="2"> {{ getLanguage() }}</ion-col>
            </ion-row>
          </template>

          <template #content>
            <ion-item
              :disabled="getLanguage() === 'es'"
              button
              @click="
                setLanguage({ lang: 'es' });
                cardLanguajeExpanded = false;
              "
            >
              <ion-label>Español</ion-label>
            </ion-item>

            <ion-item
              :disabled="getLanguage() === 'en'"
              button
              @click="
                setLanguage({ lang: 'en' });
                cardLanguajeExpanded = false;
              "
            >
              <ion-label>English</ion-label>
            </ion-item>
          </template>
        </CardOptionsExpand>
      </ion-content>
    </ion-popover>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonContent,
  IonPage,
  IonMenu,
  IonSplitPane,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonCol,
  IonRow,
  isPlatform,
  IonButton,
  IonIcon,
} from "@ionic/vue";
import { useRoute, useRouter } from "vue-router";
import { computed, onMounted, provide, reactive, ref } from "vue";
import { languageOutline, logoGitlab, playOutline, codeSlashOutline } from "ionicons/icons";
import { CardOptionsExpand } from "@dowar/ionic-extra-vue";

// interface
import { LanguajesType } from "@/utils/types";

// components
import ComponentsListComponent from "@/components/ComponentsListComponent.vue";
import ButtoneExpandComponent from "@/components/ButtonExpandComponent.vue";
import IntroComponent from "@/components/IntroComponent.vue";
import CardAlertComponent from "@/components/CardAlertComponent.vue";
import CardExpandOptions from "@/components/CardExpandOptions.vue";
import CardCodeDocPage from "@/components/CardCodeDocPage.vue";
import ListComponent from "@/components/ListComponent.vue";
import ActionSplitButtonComponent from "@/components/ActionSplitButtonComponent.vue";

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();

// vars
const route = useRoute();
const router = useRouter();
const platform = isPlatform("ios") ? "ios" : "md";
const popoverTranslate = reactive({ open: false, event: Event });
const cardLanguajeExpanded = ref(false);
const showPlayground = ref(false);

const componentRoutes = ['ButtonExpandComponent', 'CardAlertComponent', 'CardExpandOptions', 'CardCode', 'ListComponent', 'ActionSplitButtonComponent'];
const showPlaygroundBtn = computed(() => route.name && componentRoutes.includes(route.name as string));

provide('showPlayground', showPlayground);
// end vars

// life
onMounted(async () => {
  if (route?.name == "ComponentsPage")
    await router.replace({ name: "IntroComponent" });
});

const routeTitles = computed(() => ({
  IntroComponent: getTranslation({ key: "pageTitles.introduction" }),
  ButtonExpandComponent: "Button Expand",
  CardAlertComponent: "Card Alert",
  CardExpandOptions: "Card Expand Options",
  CardCode: "Card Code",
  ListComponent: "List / Todo",
  ActionSplitButtonComponent: getTranslation({ key: "pageTitles.actionSplitButton" }),
}));

const pageTitle = computed(() => {
  const currentRoute = route?.name;
  if (!currentRoute || typeof currentRoute !== "string") return "";
  if (currentRoute in routeTitles.value) {
    return routeTitles.value[currentRoute as keyof typeof routeTitles.value];
  }
  return "";
});
// end life

// functions
function togglePlayground() {
  showPlayground.value = !showPlayground.value;
}

function setLanguage(params: { lang: LanguajesType }) {
  const { lang } = params;
  translationComponent.setLanguage({ lang });
}

function getLanguage() {
  return translationComponent.getLanguage();
}

function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
</script>

<style scoped>
#componentes-content {
  width: 100%;
}
</style>

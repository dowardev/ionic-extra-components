<template>
  <ion-header class="ion-no-border">
    <ion-toolbar>
      <ion-buttons slot="end">
        <ion-button
          mode="md"
          href="https://gitlab.com/dowardev/ionic-components-page"
          target="blank"
        >
          <ion-icon :icon="logoGitlab"></ion-icon>
        </ion-button>

        <ion-button
          mode="md"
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

  <ion-page>
    <ion-content :fullscreen="true">
      <div class="logo-ionic">
        <img :src="IonicLogo" alt="Logo de Ionic" />
      </div>

      <ion-row
        style="
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
          background-color: #f4f5f8;
        "
      >
        <ion-col size="12" size-md="10" size-lg="5">
          <ion-row>
            <ion-col>
              <p
                style="
                  font-size: 3rem;
                  text-align: center;
                  font-weight: 500;
                  font-family: Comfortaa-Bold;
                "
              >
                {{ getTranslation({ key: "home.intro.description" }) }}
              </p>
            </ion-col>
          </ion-row>

          <ion-row>
            <ion-col>
              <p style="font-size: 1.2rem; text-align: center">
                {{
                  getTranslation({ key: "home.intro.installation.description" })
                }}
              </p>
            </ion-col>
          </ion-row>

          <ion-row style="display: flex; align-items: center">
            <ion-col style="display: flex; justify-content: center">
              <p>
                {{ getTranslation({ key: "home.intro.compatibility.title" }) }}
              </p>
            </ion-col>

            <ion-col>
              <div style="display: flex; justify-content: space-evenly">
                <div>
                  <ion-button fill="clear">
                    <ion-icon
                      slot="icon-only"
                      :icon="logoVue"
                      style="color: #42b883"
                    ></ion-icon>
                  </ion-button>
                </div>

                <div>
                  <ion-button fill="clear" disabled>
                    <ion-icon
                      slot="icon-only"
                      :icon="logoAngular"
                      style="color: #dd0031"
                    ></ion-icon>
                  </ion-button>
                </div>

                <div>
                  <ion-button fill="clear" disabled>
                    <ion-icon
                      slot="icon-only"
                      :icon="logoReact"
                      style="color: #61dafb"
                    ></ion-icon>
                  </ion-button>
                </div>
              </div>
            </ion-col>
          </ion-row>

          <ion-row>
            <ion-col style="display: flex; justify-content: center">
              <ion-button
                fill="outline"
                @click="$router.push({ name: 'ComponentsPage' })"
              >
                {{ getTranslation({ key: "home.buttonExpand.docs" }) }}
                <ion-icon :icon="chevronForwardOutline"></ion-icon>
              </ion-button>
            </ion-col>
          </ion-row>
        </ion-col>
      </ion-row>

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
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonContent,
  IonPage,
  IonIcon,
  IonButton,
  IonCol,
  IonRow,
} from "@ionic/vue";
import { reactive, ref } from "vue";
import { CardOptionsExpand } from "ionic-extra-components";

// interface
import { LanguajesType } from "@/utils/types";

// media
import IonicLogo from "@/assets/Ionic.png";
import {
  chevronForwardOutline,
  languageOutline,
  logoAngular,
  logoGitlab,
  logoReact,
  logoVue,
} from "ionicons/icons";

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();

// vars
const popoverTranslate = reactive({ open: false, event: Event });
const cardLanguajeExpanded = ref(false);
// end vars

// functions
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
.logo-ionic {
  position: absolute;
  top: -350px;
  right: -354px;
  width: 800px;
  height: auto;
}

.logo-ionic img {
  width: 100%;
  height: auto;
  display: block;
  opacity: 30%;
}
</style>

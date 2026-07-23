<template>
  <ion-page>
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
            href="https://gitlab.com/dowardev/ionic-components-page"
            target="_blank"
          >
            <ion-icon :icon="logoGitlab"></ion-icon>
          </ion-button>

          <ion-button id="language-trigger">
            <ion-icon :icon="languageOutline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="docs-content">
        <slot />
      </div>
    </ion-content>

    <ion-popover trigger="language-trigger">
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
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonButton,
  IonIcon,
  IonContent,
  IonPopover,
  IonItem,
  IonLabel,
  IonRow,
  IonCol,
} from "@ionic/vue"
import { logoGitlab, languageOutline } from "ionicons/icons"
import { CardOptionsExpand } from "@dowar/ionic-extra-vue"
import { ref } from "vue"
import { useDocsPage } from "@/composables/useDocsPage"

const { pageTitle, platform, getLanguage, setLanguage } = useDocsPage()

const cardLanguajeExpanded = ref(false)
</script>

<style scoped>
.docs-content {
  max-width: 920px;
  margin: 0 auto;
  width: 100%;
}
</style>

<template>
  <ion-page>
    <ion-header class="ion-no-border" mode="ios">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button
            menu="components-menu"
            :mode="platform"
            aria-label="Abrir menú de componentes"
          ></ion-menu-button>
        </ion-buttons>

        <ion-title>{{ pageTitle }}</ion-title>

        <ion-buttons slot="end">
          <ion-button
            href="https://gitlab.com/dowardev/ionic-components-page"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Repositorio en GitLab"
          >
            <ion-icon :icon="logoGitlab" aria-hidden="true"></ion-icon>
          </ion-button>

          <ion-button aria-label="Cambiar idioma" aria-haspopup="dialog" @click="openLanguagePopover">
            <ion-icon :icon="languageOutline" aria-hidden="true"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content id="main-content" class="ion-padding-horizontal">
      <slot />
    </ion-content>

    <ion-popover ref="languagePopoverRef" @did-dismiss="cardLanguageExpanded = false" aria-label="Selector de idioma">
      <ion-content class="ion-no-padding">
        <CardOptionsExpand :expanded="cardLanguageExpanded">
          <template #header>
            <ion-row
              class="ion-padding cursor-pointer"
              role="button"
              tabindex="0"
              @click="cardLanguageExpanded = !cardLanguageExpanded"
              @keydown.enter="cardLanguageExpanded = !cardLanguageExpanded"
              @keydown.space.prevent="cardLanguageExpanded = !cardLanguageExpanded"
            >
              <ion-col size="10">{{ getTranslation({ key: 'common.language' }) }}</ion-col>
              <ion-col size="2">{{ getLanguage() }}</ion-col>
            </ion-row>
          </template>

          <template #content>
            <ion-item
              :disabled="getLanguage() === 'es'"
              button
              :aria-current="getLanguage() === 'es' ? 'page' : undefined"
              @click="
                setLanguage({ lang: 'es' });
                cardLanguageExpanded = false;
                dismissLanguagePopover();
              "
            >
              <ion-label>Español</ion-label>
              <ion-icon v-if="getLanguage() === 'es'" slot="end" :icon="checkmarkOutline" color="success" aria-hidden="true"></ion-icon>
            </ion-item>

            <ion-item
              :disabled="getLanguage() === 'en'"
              button
              :aria-current="getLanguage() === 'en' ? 'page' : undefined"
              @click="
                setLanguage({ lang: 'en' });
                cardLanguageExpanded = false;
                dismissLanguagePopover();
              "
            >
              <ion-label>English</ion-label>
              <ion-icon v-if="getLanguage() === 'en'" slot="end" :icon="checkmarkOutline" color="success" aria-hidden="true"></ion-icon>
            </ion-item>

            <ion-item
              :disabled="getLanguage() === 'pt'"
              button
              :aria-current="getLanguage() === 'pt' ? 'page' : undefined"
              @click="
                setLanguage({ lang: 'pt' });
                cardLanguageExpanded = false;
                dismissLanguagePopover();
              "
            >
              <ion-label>Português</ion-label>
              <ion-icon v-if="getLanguage() === 'pt'" slot="end" :icon="checkmarkOutline" color="success" aria-hidden="true"></ion-icon>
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
import { logoGitlab, languageOutline, checkmarkOutline } from "ionicons/icons"
import { CardOptionsExpand } from "@dowar/ionic-extra-vue"
import { ref } from "vue"
import { useDocsPage } from "@/composables/useDocsPage"

const { pageTitle, platform, getLanguage, setLanguage } = useDocsPage()

const cardLanguageExpanded = ref(false)
const languagePopoverRef = ref<InstanceType<typeof IonPopover> | null>(null)

import TranslationComponent from "@/controllers/translationController"
const translationComponent = new TranslationComponent()

function getTranslation(params: { key: string }) {
  const { key } = params
  return translationComponent.getTranslation({ key })
}

async function openLanguagePopover(event: MouseEvent) {
  await languagePopoverRef.value?.$el.present(event)
}

async function dismissLanguagePopover() {
  await languagePopoverRef.value?.$el.dismiss()
}
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}

.cursor-pointer:focus-visible {
  outline: 2px solid var(--ion-color-primary);
  outline-offset: 2px;
  border-radius: var(--border-radius-sm);
}
</style>
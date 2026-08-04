<template>
  <nav class="components-nav" aria-label="Navegación de componentes">
    <ion-row>
      <ion-col>
        <ion-item class="framework-selector" lines="full">
          <ion-select
            interface="popover"
            :label="getTranslation({ key: 'menu.framework-selector.main-label' })"
            value="vue"
            aria-label="Seleccionar framework"
          >
            <ion-select-option value="vue">Vue</ion-select-option>
            <ion-select-option disabled value="angular">Angular</ion-select-option>
            <ion-select-option disabled value="react">React</ion-select-option>
          </ion-select>
        </ion-item>
      </ion-col>
    </ion-row>

    <PackageVersionSelector />

    <ion-list class="ion-margin-top" lines="none">
      <ion-list-header>
        <ion-label>{{ getTranslation({ key: 'menu.introduccion' }) }}</ion-label>
      </ion-list-header>

      <ComponentNavItem
        :to="{ name: 'IntroComponent' }"
        :icon="homeOutline"
        :label="getTranslation({ key: 'menu.introduccion' })"
        :is-active="$route.name === 'IntroComponent'"
      />

      <ion-list-header>
        <ion-label>Componentes</ion-label>
      </ion-list-header>

      <ComponentNavItem
        :to="{ name: 'ButtonExpandComponent' }"
        :icon="expandOutline"
        :label="getTranslation({ key: 'pageTitles.buttonExpand' })"
        :is-active="$route.name === 'ButtonExpandComponent'"
      />

      <ComponentNavItem
        :to="{ name: 'CardAlertComponent' }"
        :icon="alertCircleOutline"
        :label="getTranslation({ key: 'pageTitles.cardAlert' })"
        :is-active="$route.name === 'CardAlertComponent'"
      />

      <ComponentNavItem
        :to="{ name: 'CardExpandOptions' }"
        :icon="menuOutline"
        :label="getTranslation({ key: 'pageTitles.cardExpandOptions' })"
        :is-active="$route.name === 'CardExpandOptions'"
      />

      <ComponentNavItem
        :to="{ name: 'CardCode' }"
        :icon="codeOutline"
        :label="getTranslation({ key: 'pageTitles.cardCode' })"
        :is-active="$route.name === 'CardCode'"
      />

      <ComponentNavItem
        :to="{ name: 'ListComponent' }"
        :icon="listOutline"
        :label="getTranslation({ key: 'pageTitles.listComponent' })"
        :is-active="$route.name === 'ListComponent'"
      />

      <ComponentNavItem
        :to="{ name: 'ActionSplitButtonComponent' }"
        :icon="appsOutline"
        :label="getTranslation({ key: 'pageTitles.actionSplitButton' })"
        :is-active="$route.name === 'ActionSplitButtonComponent'"
      />
    </ion-list>
  </nav>
</template>

<script setup lang="ts">
import {
  IonCol,
  IonItem,
  IonLabel,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonList,
  IonListHeader,
} from "@ionic/vue";
import { homeOutline, expandOutline, alertCircleOutline, menuOutline, codeOutline, listOutline, appsOutline } from "ionicons/icons";

// 3. Child components
import PackageVersionSelector from "@/components/PackageVersionSelector.vue"
import ComponentNavItem from "./ComponentNavItem.vue"

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();

// functions
function getTranslation(params: { key: string }) {
  const { key } = params
  return translationComponent.getTranslation({ key })
}
</script>

<style scoped>
.components-nav {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.framework-selector {
  --background: transparent;
}

ion-list {
  flex: 1;
  overflow-y: auto;
}

ion-list-header {
  --padding-start: 16px;
  --padding-end: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.7rem;
  color: var(--ion-text-color-step-400);
}
</style>
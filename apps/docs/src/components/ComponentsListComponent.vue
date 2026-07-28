<template>
  <ion-row>
    <ion-col>
      <ion-item style="background: transparent" lines="full">
        <ion-select
          interface="popover"
          :label="getTranslation({ key: 'menu.framework-selector.main-label' })"
          value="vue"
        >
          <ion-select-option value="vue"> Vue </ion-select-option>
          <ion-select-option disabled value="angular">
            Angular
          </ion-select-option>
          <ion-select-option disabled value="react"> React</ion-select-option>
        </ion-select>
      </ion-item>
    </ion-col>
  </ion-row>

  <PackageVersionSelector />

  <ion-row>
    <ion-col>
      <!-- introduction -->
      <div
        :class="{
          'menu-option-selected': $route.name == 'IntroComponent',
        }"
      >
        <ion-item
          button
          lines="none"
          @click="$router.push({ name: 'IntroComponent' })"
        >
          <ion-label>{{
            getTranslation({ key: "menu.introduccion" })
          }}</ion-label>
        </ion-item>
      </div>

      <!-- button expand -->
      <div
        :class="{
          'menu-option-selected': $route.name == 'ButtonExpandComponent',
        }"
      >
        <ion-item
          button
          lines="none"
          @click="$router.push({ name: 'ButtonExpandComponent' })"
        >
          <ion-label>Button Expand</ion-label>
        </ion-item>
      </div>

      <!-- card alert -->
      <div
        :class="{
          'menu-option-selected': $route.name == 'CardAlertComponent',
        }"
      >
        <ion-item
          button
          lines="none"
          @click="$router.push({ name: 'CardAlertComponent' })"
        >
          <ion-label>Card Alert</ion-label>
        </ion-item>
      </div>

      <!-- Card expand -->
      <div
        :class="{
          'menu-option-selected': $route.name == 'CardExpandOptions',
        }"
      >
        <ion-item
          button
          lines="none"
          @click="$router.push({ name: 'CardExpandOptions' })"
        >
          <ion-label>Card options expand</ion-label>
        </ion-item>
      </div>

      <!-- Card code -->
      <div
        :class="{
          'menu-option-selected': $route.name == 'CardCode',
        }"
      >
        <ion-item
          button
          lines="none"
          @click="$router.push({ name: 'CardCode' })"
        >
          <ion-label>Card code</ion-label>
        </ion-item>
      </div>

      <!-- List / Todo -->
      <div
        :class="{
          'menu-option-selected': $route.name == 'ListComponent',
        }"
      >
        <ion-item
          button
          lines="none"
          @click="$router.push({ name: 'ListComponent' })"
        >
          <ion-label>List / Todo</ion-label>
        </ion-item>
      </div>

      <!-- Action Split Button -->
      <div
        :class="{
          'menu-option-selected': $route.name == 'ActionSplitButtonComponent',
        }"
      >
        <ion-item
          button
          lines="none"
          @click="$router.push({ name: 'ActionSplitButtonComponent' })"
        >
          <ion-label>Action Split Button</ion-label>
        </ion-item>
      </div>
    </ion-col>
  </ion-row>
</template>

<script setup lang="ts">
import {
  IonCol,
  IonItem,
  IonLabel,
  IonRow,
  IonSelect,
  IonSelectOption,
} from "@ionic/vue";
// Removed unused "useI18n" import

// 3. Child components
import PackageVersionSelector from "@/components/PackageVersionSelector.vue"

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

// functions
function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
</script>

<style scoped>
.menu-option-selected {
  border-left: 6px solid var(--ion-color-secondary);
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
  transition: border-left 0.4s ease-in-out;
}

.menu-option-selected > ion-item {
  --background: var(--ion-color-primary-background-hover);
  transition: background 0.4s ease-in-out;
}

.menu-option-selected > ion-item > ion-label {
  color: var(--ion-color-secondary);
  transition: color 0.4s ease-in-out;
}
</style>

<template>
  <ion-row>
    <ion-col>
      <ion-item style="background: transparent" lines="full">
        <ion-select interface="popover" label="Variante" value="vue">
          <ion-select-option value="vue"> Vue </ion-select-option>
          <ion-select-option disabled value="angular">
            Angular</ion-select-option
          >
          <ion-select-option disabled vue="react"> React</ion-select-option>
        </ion-select>
      </ion-item>
    </ion-col>
  </ion-row>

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
          @click="$router.push({ name: 'IntroComponent' })"
          lines="none"
        >
          <ion-label>introducción</ion-label>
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
          @click="$router.push({ name: 'ButtonExpandComponent' })"
          lines="none"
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
          @click="$router.push({ name: 'CardAlertComponent' })"
          lines="none"
        >
          <ion-label>Card Alert</ion-label>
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

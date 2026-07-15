<template>
  <ion-app>
    <ion-router-outlet id="main" />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue'
</script>

<style>
html {
  scroll-behavior: smooth;
}
@media (min-width: 1200px) {
  ion-content {
    --offset-bottom: auto !important;
  }
}
</style>

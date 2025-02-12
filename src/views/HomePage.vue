<template>
  <div style="height: 100%; background: white">
    <CardOptionsExpand id="pr">
      <template #header>
        <ion-item>
          <ion-label>1</ion-label>
        </ion-item>
      </template>
      <template #content>
        <ion-item>
          <ion-label>2</ion-label>
        </ion-item>

        <ion-item>
          <ion-label>2</ion-label>
        </ion-item>

        <ion-item>
          <ion-label>2</ion-label>
        </ion-item>
      </template>
    </CardOptionsExpand>
  </div>
</template>

<script setup lang="ts">
import CardOptionsExpand from "../lib/componentes/vue/CardOptionsExpand.vue";
//
</script>

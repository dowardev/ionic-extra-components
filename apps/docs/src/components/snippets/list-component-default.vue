<template>
  <ion-page>
    <div>
      <ListComponent
        :input="{ placeholder: 'Escribe algo...' }"
        :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
        :elements="['Item 1', 'Item 2', 'Item 3']"
      />
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue"
import { ListComponent } from "@dowar/ionic-extra-vue"
</script>
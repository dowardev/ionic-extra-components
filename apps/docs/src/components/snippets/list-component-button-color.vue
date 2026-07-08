<template>
  <ion-page>
    <div>
      <ListComponent
        :input="{ placeholder: 'Elemento...' }"
        :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
        :elements="['Item 1', 'Item 2']"
      />
      <ListComponent
        :input="{ placeholder: 'Elemento...' }"
        :button="{ text: 'Agregar', fill: 'solid', color: 'secondary' }"
        :elements="['Item 1', 'Item 2']"
      />
      <ListComponent
        :input="{ placeholder: 'Elemento...' }"
        :button="{ text: 'Agregar', fill: 'solid', color: 'success' }"
        :elements="['Item 1', 'Item 2']"
      />
      <ListComponent
        :input="{ placeholder: 'Elemento...' }"
        :button="{ text: 'Agregar', fill: 'solid', color: 'warning' }"
        :elements="['Item 1', 'Item 2']"
      />
      <ListComponent
        :input="{ placeholder: 'Elemento...' }"
        :button="{ text: 'Agregar', fill: 'solid', color: 'danger' }"
        :elements="['Item 1', 'Item 2']"
      />
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue"
import { ListComponent } from "@dowar/ionic-extra-vue"
</script>
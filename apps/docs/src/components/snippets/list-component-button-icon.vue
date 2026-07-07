<template>
  <ion-page>
    <div>
      <ListComponent
        :input="{ placeholder: 'Elemento...' }"
        :button="{ text: 'Agregar', fill: 'solid', color: 'primary', icon: { path: addOutline, position: 'start', type: 'icon' } }"
        :elements="['Item 1']"
      />
      <ListComponent
        :input="{ placeholder: 'Elemento...' }"
        :button="{ text: '', fill: 'solid', color: 'primary', icon: { path: addOutline, position: 'start', type: 'icon' } }"
        :elements="['Item 1']"
      />
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue"
import { ListComponent } from "ionic-extra-components"
import { addOutline } from "ionicons/icons"
</script>
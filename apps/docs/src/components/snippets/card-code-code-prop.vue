<template>
  <ion-page>
    <div>
      <CardCode language="html" :code="'<b>Hola mundo</b>'">
        <template #icon>
          <ion-icon :icon="logoHtml5"></ion-icon>
        </template>
      </CardCode>
      <CardCode :code="'<b>Hola mundo</b>'">
        <template #icon>
          <ion-icon :icon="logoHtml5"></ion-icon>
        </template>
      </CardCode>
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonIcon } from "@ionic/vue"
import { CardCode } from "ionic-extra-components"
import { logoHtml5 } from "ionicons/icons"
</script>
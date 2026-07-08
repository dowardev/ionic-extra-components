<template>
  <ion-page>
    <div>
      <CardCode language="html" :shadow="true" :code="'<b>Hola mundo</b>'">
        <template #icon>
          <ion-icon :icon="logoHtml5"></ion-icon>
        </template>
      </CardCode>
      <CardCode language="html" :shadow="false" :code="'<b>Hola mundo</b>'">
        <template #icon>
          <ion-icon :icon="logoHtml5"></ion-icon>
        </template>
      </CardCode>
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonIcon } from "@ionic/vue"
import { CardCode } from "@dowar/ionic-extra-vue"
import { logoHtml5 } from "ionicons/icons"
</script>
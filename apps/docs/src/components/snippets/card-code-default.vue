<template>
  <ion-page>
    <div>
      <CardCode
        language="html"
        color="primary"
        :border="true"
        :shadow="false"
        :prettier-format="true"
        :code="'Hola mundo'"
      >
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
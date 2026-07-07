<template>
  <ion-page>
    <div>
      <LoadButton :status="status" @click="status = !status">
        <template #icon-start>
          <ion-icon :icon="refreshOutline"></ion-icon>
        </template>
        <template #message>Hola mundo</template>
      </LoadButton>
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue"
import { refreshOutline } from "ionicons/icons"
import { LoadButton } from "ionic-extra-components"
import { ref } from "vue"

const status = ref(false)
</script>
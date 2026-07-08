<template>
  <ion-page>
    <div>
      <LoadButton :status="statusButton1" color="primary" @click="statusButton1 = !statusButton1">
        <template #icon-start>
          <ion-icon :icon="refreshOutline"></ion-icon>
        </template>
        <template #message>Hola mundo</template>
      </LoadButton>
      <LoadButton :status="statusButton2" color="danger" @click="statusButton2 = !statusButton2">
        <template #icon-start>
          <ion-icon :icon="refreshOutline"></ion-icon>
        </template>
        <template #message>Hola mundo</template>
      </LoadButton>
      <LoadButton :status="statusButton3" color="primary" @click="statusButton3 = !statusButton3">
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
import { LoadButton } from "@dowar/ionic-extra-vue"
import { ref } from "vue"

const statusButton1 = ref(false)
const statusButton2 = ref(false)
const statusButton3 = ref(false)
</script>
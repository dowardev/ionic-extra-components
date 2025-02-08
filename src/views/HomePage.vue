<template>
  <ion-page>
    <LoadButton @click="pr()" :status :shadow="false">
      <template #icon-start>
        <ion-icon :icon="closeOutline"></ion-icon>
      </template>
      <template #message> Cargando... </template>
      <template #icon-end>
        <ion-icon :icon="closeOutline"></ion-icon>
      </template>
    </LoadButton>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue";
import { closeOutline } from "ionicons/icons";
import LoadButton from "@/lib/componentes/vue/LoadButton.vue";
import { ref } from "vue";

const status = ref(false);
function pr() {
  status.value = !status.value;
}
</script>

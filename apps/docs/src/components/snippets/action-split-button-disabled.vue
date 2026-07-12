<template>
  <ion-page>
    <ActionSplitButton label="Deshabilitado" :disabled="true" @click="handleClick" />
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue"
import { ActionSplitButton } from "@dowar/ionic-extra-vue"

function handleClick() {
  console.log("clicked")
}
</script>

<template>
  <ion-page>
    <ActionSplitButton label="Success" color="success" @click="handleClick" />
    <ActionSplitButton label="Danger" color="danger" @click="handleClick" />
    <ActionSplitButton label="Dark" color="dark" @click="handleClick" />
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue"
import { ActionSplitButton } from "@dowar/ionic-extra-vue"

function handleClick() {
  console.log("clicked")
}
</script>

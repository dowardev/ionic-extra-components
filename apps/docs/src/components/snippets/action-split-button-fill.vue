<template>
  <ion-page>
    <ActionSplitButton label="Solid" fill="solid" @click="handleClick" />
    <ActionSplitButton label="Outline" fill="outline" @click="handleClick" />
    <ActionSplitButton label="Clear" fill="clear" @click="handleClick" />
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue"
import { ActionSplitButton } from "@dowar/ionic-extra-vue"

function handleClick() {
  console.log("clicked")
}
</script>

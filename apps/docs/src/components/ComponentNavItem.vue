<template>
  <ion-item
    :button="!isActive"
    lines="none"
    :class="{ 'nav-item-active': isActive }"
    :aria-current="isActive ? 'page' : undefined"
    :aria-label="label"
    @click="navigate"
  >
    <ion-icon slot="start" :icon="icon" aria-hidden="true" :class="{ 'nav-icon-active': isActive }"></ion-icon>
    <ion-label>{{ label }}</ion-label>
  </ion-item>
</template>

<script setup lang="ts">
import { IonItem, IonIcon, IonLabel } from "@ionic/vue"
import { defineProps, withDefaults } from "vue"
import router from "@/router"

interface Props {
  to: { name: string }
  icon: string
  label: string
  isActive: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isActive: false,
})

function navigate() {
  router.push(props.to)
}
</script>

<style scoped>
.nav-item-active {
  --background: rgba(var(--ion-color-primary-rgb), 0.08);
  border-left: 4px solid var(--ion-color-primary);
  border-radius: 0 var(--border-radius-sm) var(--border-radius-sm) 0;
}

.nav-item-active > ion-icon {
  color: var(--ion-color-primary);
}

.nav-icon-active {
  color: var(--ion-color-primary);
}
</style>
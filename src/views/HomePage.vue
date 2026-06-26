<template>
  <div style="height: 100%; background: var(--ion-background-color, #ffffff)">
    <ion-row>
      <ion-col size="6">
        <CustomComponent
          ref="componentRef"
          :expanded="isCardExpanded"
          :border="{ active: false, type: 'animated', color: 'primary' }"
        >
          <template #header>
            <ion-item button @click="isCardExpanded = !isCardExpanded">
              <ion-label>Click to Expand/Collapse</ion-label>
            </ion-item>
          </template>

          <template #content>
            <ion-item button @click="isCardExpanded = !isCardExpanded">
              <ion-label>lorem</ion-label>
            </ion-item>

            <ion-item button @click="isCardExpanded = !isCardExpanded">
              <ion-label>lorem</ion-label>
            </ion-item>
          </template>
        </CustomComponent>
      </ion-col>
    </ion-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import CustomComponent from "../lib/componentes/vue/CardOptionsExpand.vue";

const componentRef = ref<InstanceType<typeof CustomComponent> | null>(null);

const isCardExpanded = ref(true);

function handleExpandChange(expanded: boolean) {
  isCardExpanded.value = expanded;
}

function toggleCard() {
  isCardExpanded.value = !isCardExpanded.value;
}
</script>

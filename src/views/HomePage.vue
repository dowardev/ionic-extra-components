<template>
  <div style="height: 100%; background: white">
    <ion-row>
      <ion-col size="6">
        <button @click="toggleCard">Toggle Card</button>
        <CustomComponent
          ref="componentRef"
          :expanded="isCardExpanded"
          :border="{ active: true, type: 'animated', color: 'primary' }"
          @expanded-change="handleExpandChange"
        >
          <template #header>
            <h3>Click to Expand/Collapse</h3>
          </template>
          <template #content>
            <p>This is the expandable content inside the card.</p>
          </template>
        </CustomComponent>

        <CustomComponent
          ref="componentRef"
          :expanded="isCardExpanded"
          :border="{ active: true, type: 'animated', color: 'success' }"
          @expanded-change="handleExpandChange"
        >
          <template #header>
            <h3>Click to Expand/Collapse</h3>
          </template>
          <template #content>
            <p>This is the expandable content inside the card.</p>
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

const isCardExpanded = ref(false);

function handleExpandChange(expanded: boolean) {
  isCardExpanded.value = expanded;
}

function toggleCard() {
  isCardExpanded.value = !isCardExpanded.value;
}
</script>

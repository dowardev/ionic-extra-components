<template>
  <div style="height: 100%; background: white">
    <ion-row>
      <ion-col size="6">
        <ion-button @click="getData">Get Data</ion-button>
        <CustomComponent
          ref="componentRef"
          :input="{ placeholder: 'Enter text' }"
          :button="{
            fill: 'solid',
            text: '',
            icon: { path: addOutline, type: 'icon', position: 'start' },
          }"
          :elements="[
            { checked: true, value: 'test1' },
            { checked: false, value: 'test2' },
            { checked: false, value: 'test3' },
            { checked: false, value: 'test4' },
            { checked: false, value: 'test5' },
            { checked: false, value: 'test6' },
          ]"
          @change="printData"
        ></CustomComponent>
      </ion-col>
    </ion-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import CustomComponent from "../lib/componentes/vue/TODOComponent.vue";
import { addOutline } from "ionicons/icons";

const componentRef = ref<InstanceType<typeof CustomComponent> | null>(null);

function getData() {
  console.log(componentRef.value?.getElements());
}

function printData(value: string) {
  console.log(value);
}
</script>

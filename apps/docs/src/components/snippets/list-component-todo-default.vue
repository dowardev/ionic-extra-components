<template>
  <ion-page>
    <div>
      <ListComponent
        mode="todo"
        :input="{ placeholder: 'Nueva tarea...' }"
        :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
        :elements="[
          { checked: false, value: 'Tarea 1' },
          { checked: true, value: 'Tarea completada' },
          { checked: false, value: 'Tarea 3' },
        ]"
      />
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage } from "@ionic/vue"
import { ListComponent } from "@dowar/ionic-extra-vue"
</script>
<template>
  <ion-page>
    <div>
      <ion-row>
        <ion-col>
          <CardOptionsExpand
            :border="{ active: true, type: 'solid', color: 'primary' }"
            :expanded="cardBorderSolidExpanded"
          >
            <template #header>
              <ion-row style="cursor: pointer" class="ion-padding" @click="cardBorderSolidExpanded = !cardBorderSolidExpanded">
                <ion-col size="10"> Tareas </ion-col>
              </ion-row>
            </template>
            <template #content>
              <ion-item v-for="(task, indexTask) in tasks" :key="indexTask" button @click="task.checked = !task.checked">
                <ion-checkbox slot="start" :checked="task.checked"></ion-checkbox>
                <ion-label>{{ task.task }}</ion-label>
              </ion-item>
            </template>
          </CardOptionsExpand>
        </ion-col>
      </ion-row>
      <ion-row>
        <ion-col>
          <CardOptionsExpand
            :expanded="cardBorderAnimatedExpanded"
            :border="{ active: cardBorderAnimatedExpanded, type: 'animated', color: 'danger' }"
          >
            <template #header>
              <ion-item button :lines="cardBorderAnimatedExpanded ? 'full' : 'none'"
                @click="cardBorderAnimatedExpanded = !cardBorderAnimatedExpanded">
                <ion-label>Continuar?</ion-label>
              </ion-item>
            </template>
            <template #content>
              <ion-item button @click="cardBorderAnimatedExpanded = false">
                <ion-label color="danger">Si</ion-label>
              </ion-item>
              <ion-item button @click="cardBorderAnimatedExpanded = false">
                <ion-label>No</ion-label>
              </ion-item>
            </template>
          </CardOptionsExpand>
        </ion-col>
      </ion-row>
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonRow, IonCol, IonItem, IonLabel, IonCheckbox } from "@ionic/vue"
import { CardOptionsExpand } from "@dowar/ionic-extra-vue"
import { ref } from "vue"

const cardBorderSolidExpanded = ref(false)
const cardBorderAnimatedExpanded = ref(false)
const tasks = ref([
  { checked: false, task: "Tarea 1" },
  { checked: true, task: "Tarea 2" },
  { checked: false, task: "Tarea 3" },
])
</script>
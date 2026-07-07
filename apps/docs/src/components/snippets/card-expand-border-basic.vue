<template>
  <ion-page>
    <div>
      <ion-row>
        <ion-col>
          <CardOptionsExpand
            :expanded="phraseCardExpanded"
          >
            <template #header>
              <ion-row style="cursor: pointer" class="ion-padding" @click="phraseCardExpanded = !phraseCardExpanded">
                <ion-col size="10"> Frase: </ion-col>
                <ion-col size="2">{{ phraseSelected }}</ion-col>
              </ion-row>
            </template>
            <template #content>
              <ion-item button @click="phraseSelected = 'lorem'; phraseCardExpanded = false">
                <ion-label>Lorem</ion-label>
              </ion-item>
              <ion-item button @click="phraseSelected = 'ipsum'; phraseCardExpanded = false">
                <ion-label>ipsum</ion-label>
              </ion-item>
            </template>
          </CardOptionsExpand>
        </ion-col>
      </ion-row>
      <ion-row>
        <ion-col>
          <CardOptionsExpand
            :expanded="tasksCardExpanded"
          >
            <template #header>
              <ion-row style="cursor: pointer" class="ion-padding" @click="tasksCardExpanded = !tasksCardExpanded">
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
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonRow, IonCol, IonItem, IonLabel, IonCheckbox } from "@ionic/vue"
import { CardOptionsExpand } from "ionic-extra-components"
import { ref } from "vue"

const phraseCardExpanded = ref(false)
const phraseSelected = ref("")
const tasksCardExpanded = ref(false)
const tasks = ref([
  { checked: false, task: "Tarea 1" },
  { checked: true, task: "Tarea 2" },
  { checked: false, task: "Tarea 3" },
])
</script>
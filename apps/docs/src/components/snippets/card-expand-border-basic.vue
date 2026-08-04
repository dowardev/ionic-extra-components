<template>
  <ion-page>
    <div>
      <ion-row>
        <ion-col>
          <CardOptionsExpand :expanded="phraseCardExpanded">
            <template #header>
              <ion-item
                button
                :aria-expanded="phraseCardExpanded"
                lines="none"
                @click="phraseCardExpanded = !phraseCardExpanded"
                @keydown.enter.space.prevent="phraseCardExpanded = !phraseCardExpanded"
              >
                <ion-label>Frase: {{ phraseSelected }}</ion-label>
                <ion-icon
                  slot="end"
                  :icon="phraseCardExpanded ? chevronUpOutline : chevronDownOutline"
                  aria-hidden="true"
                />
              </ion-item>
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
          <CardOptionsExpand :expanded="tasksCardExpanded">
            <template #header>
              <ion-item
                button
                :aria-expanded="tasksCardExpanded"
                lines="none"
                @click="tasksCardExpanded = !tasksCardExpanded"
                @keydown.enter.space.prevent="tasksCardExpanded = !tasksCardExpanded"
              >
                <ion-label>Tareas</ion-label>
                <ion-icon
                  slot="end"
                  :icon="tasksCardExpanded ? chevronUpOutline : chevronDownOutline"
                  aria-hidden="true"
                />
              </ion-item>
            </template>
            <template #content>
              <ion-item
                v-for="(task, indexTask) in tasks"
                :key="indexTask"
                lines="none"
              >
                <ion-checkbox
                  slot="start"
                  :checked="task.checked"
                  @ion-change="task.checked = $event.detail.checked"
                ></ion-checkbox>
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
import { IonPage, IonRow, IonCol, IonItem, IonLabel, IonCheckbox, IonIcon } from "@ionic/vue"
import { chevronDownOutline, chevronUpOutline } from "ionicons/icons"
import { CardOptionsExpand } from "@dowar/ionic-extra-vue"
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

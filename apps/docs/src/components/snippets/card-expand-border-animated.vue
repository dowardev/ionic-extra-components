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
              <ion-item
                button
                :aria-expanded="cardBorderSolidExpanded"
                lines="none"
                @click="cardBorderSolidExpanded = !cardBorderSolidExpanded"
                @keydown.enter.space.prevent="cardBorderSolidExpanded = !cardBorderSolidExpanded"
              >
                <ion-label>Tareas</ion-label>
                <ion-icon
                  slot="end"
                  :icon="cardBorderSolidExpanded ? chevronUpOutline : chevronDownOutline"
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
      <ion-row>
        <ion-col>
          <CardOptionsExpand
            :expanded="cardBorderAnimatedExpanded"
            :border="{ active: cardBorderAnimatedExpanded, type: 'animated', color: 'danger' }"
          >
            <template #header>
              <ion-item
                button
                :aria-expanded="cardBorderAnimatedExpanded"
                :lines="cardBorderAnimatedExpanded ? 'full' : 'none'"
                @click="cardBorderAnimatedExpanded = !cardBorderAnimatedExpanded"
                @keydown.enter.space.prevent="
                  cardBorderAnimatedExpanded = !cardBorderAnimatedExpanded
                "
              >
                <ion-label>Continuar?</ion-label>
                <ion-icon
                  slot="end"
                  :icon="cardBorderAnimatedExpanded ? chevronUpOutline : chevronDownOutline"
                  aria-hidden="true"
                />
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
import { IonPage, IonRow, IonCol, IonItem, IonLabel, IonCheckbox, IonIcon } from "@ionic/vue"
import { chevronDownOutline, chevronUpOutline } from "ionicons/icons"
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

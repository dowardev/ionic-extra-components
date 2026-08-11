<template>
  <ion-page>
    <div>
      <ion-row>
        <ion-col>
          <CardOptionsExpand :expanded="shadowTrueExpanded" :shadow="true">
            <template #header>
              <ion-item
                button
                :aria-expanded="shadowTrueExpanded"
                lines="none"
                @click="shadowTrueExpanded = !shadowTrueExpanded"
                @keydown.enter.space.prevent="shadowTrueExpanded = !shadowTrueExpanded"
              >
                <ion-label>Opciones con sombra</ion-label>
                <ion-icon
                  slot="end"
                  :icon="shadowTrueExpanded ? chevronUpOutline : chevronDownOutline"
                  aria-hidden="true"
                />
              </ion-item>
            </template>
            <template #content>
              <ion-item button>
                <ion-label>Opción 1</ion-label>
              </ion-item>
              <ion-item button>
                <ion-label>Opción 2</ion-label>
              </ion-item>
            </template>
          </CardOptionsExpand>
        </ion-col>
      </ion-row>
      <ion-row>
        <ion-col>
          <CardOptionsExpand :expanded="shadowFalseExpanded" :shadow="false">
            <template #header>
              <ion-item
                button
                :aria-expanded="shadowFalseExpanded"
                lines="none"
                @click="shadowFalseExpanded = !shadowFalseExpanded"
                @keydown.enter.space.prevent="shadowFalseExpanded = !shadowFalseExpanded"
              >
                <ion-label>Opciones sin sombra</ion-label>
                <ion-icon
                  slot="end"
                  :icon="shadowFalseExpanded ? chevronUpOutline : chevronDownOutline"
                  aria-hidden="true"
                />
              </ion-item>
            </template>
            <template #content>
              <ion-item button>
                <ion-label>Opción 1</ion-label>
              </ion-item>
              <ion-item button>
                <ion-label>Opción 2</ion-label>
              </ion-item>
            </template>
          </CardOptionsExpand>
        </ion-col>
      </ion-row>
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonRow, IonCol, IonItem, IonLabel, IonIcon } from "@ionic/vue"
import { chevronDownOutline, chevronUpOutline } from "ionicons/icons"
import { CardOptionsExpand } from "@dowar/ionic-extra-vue"
import { ref } from "vue"

const shadowTrueExpanded = ref(false)
const shadowFalseExpanded = ref(false)
</script>

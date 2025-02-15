<template>
  <ComponentDocs :props-table="tables">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>Card Options Expand</b> te permite mostrar elementos gracias a
              su capacidad de expandirse.
            </ion-text>
          </p>
        </ion-col>
      </ion-row>
    </template>

    <template #examples>
      <!-- example -->
      <section>
        <!-- use -->
        <ion-row>
          <ion-col>
            <h2>Uso</h2>
          </ion-col>
        </ion-row>

        <!-- basic -->
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>Básico</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    Existen muchas posibilidades, aquí están algunos ejemplos.
                  </ion-text>
                </p>
                <CardOptionsExpand
                  :expanded="basicPhraseExpanded"
                  @expanded-change="basicPhraseExpanded = $event"
                >
                  <template #header>
                    <ion-row style="cursor: pointer" class="ion-padding">
                      <ion-col size="10"> Frase: </ion-col>

                      <ion-col size="2"> {{ basicPhrase }} </ion-col>
                    </ion-row>
                  </template>

                  <template #content>
                    <ion-item
                      button
                      @click="
                        basicPhrase = 'lorem';
                        basicPhraseExpanded = false;
                      "
                    >
                      <ion-label>Lorem</ion-label>
                    </ion-item>

                    <ion-item
                      button
                      @click="
                        basicPhrase = 'ipsum';
                        basicPhraseExpanded = false;
                      "
                    >
                      <ion-label>ipsum</ion-label>
                    </ion-item>
                  </template>
                </CardOptionsExpand>

                <CardOptionsExpand>
                  <template #header>
                    <ion-row style="cursor: pointer" class="ion-padding">
                      <ion-col size="10"> Tareas </ion-col>
                    </ion-row>
                  </template>

                  <template #content>
                    <ion-item
                      v-for="(task, indexTask) in basicTasks"
                      :key="indexTask"
                      button
                      @click="task.checked = !task.checked"
                    >
                      <ion-checkbox
                        slot="start"
                        :checked="task.checked"
                      ></ion-checkbox>
                      <ion-label>{{ task.task }}</ion-label>
                    </ion-item>
                  </template>
                </CardOptionsExpand>

                <!-- code -->
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </section>
    </template>
  </ComponentDocs>
</template>

<script setup lang="ts">
import {
  alertOutline,
  checkmarkOutline,
  closeOutline,
  informationOutline,
} from "ionicons/icons";
import {
  IonRow,
  IonCol,
  IonText,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
} from "@ionic/vue";
import { ref } from "vue";

// components
import { CardOptionsExpand } from "ionic-extra-components";
import ComponentDocs from "./ComponentDocs.vue";
// end components

// vars
const tables = [
  {
    title: "Expanded",
    rows: [
      {
        label: "Descripción",
        value: "Le indica al componente si debe expandirse o colapsarse",
      },
      { label: "Atributo", value: "expanded" },
      {
        label: "Tipo",
        value: "boolean",
      },
      { label: "Por defecto", value: "false" },
    ],
  },
];
const basicPhrase = ref("");
const basicPhraseExpanded = ref(false);
const basicTasks = ref([
  { checked: false, task: "Tarea 1" },
  { checked: true, task: "Tarea 2" },
  { checked: false, task: "Tarea 3" },
]);
// end vars

// functions
</script>

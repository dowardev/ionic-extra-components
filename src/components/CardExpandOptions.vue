<template>
  <ComponentDocs :props-table="tables" :anatomy>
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

                <ion-row>
                  <ion-col>
                    <CardOptionsExpand :expanded="basicPhraseExpanded">
                      <template #header>
                        <ion-row
                          style="cursor: pointer"
                          class="ion-padding"
                          @click="basicPhraseExpanded = !basicPhraseExpanded"
                        >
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
                  </ion-col>
                </ion-row>

                <ion-row>
                  <ion-col>
                    <CardOptionsExpand :expanded="basicTasksExpanded">
                      <template #header>
                        <ion-row
                          style="cursor: pointer"
                          class="ion-padding"
                          @click="basicTasksExpanded = !basicTasksExpanded"
                        >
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
                  </ion-col>
                </ion-row>

                <!-- code -->
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- border -->
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>Border</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    Se pueden definir dos tipos de bordes, sólido y animado,
                    como color se le puede asignar cualquier color de los ya
                    predefinidos por Ionic(primary,danger,success,etc) o los
                    creados por el usuario usando la
                    <a
                      href="https://ionicframework.com/docs/theming/colors#new-color-creator"
                      target="_blank"
                      >herramienta
                    </a>
                    de Ionic.
                  </ion-text>
                </p>

                <ion-row>
                  <ion-col>
                    <CardOptionsExpand
                      :border="{
                        active: true,
                        type: 'solid',
                        color: 'primary',
                      }"
                      :expanded="cardBorderSolidExpanded"
                    >
                      <template #header>
                        <ion-row
                          style="cursor: pointer"
                          class="ion-padding"
                          @click="
                            cardBorderSolidExpanded = !cardBorderSolidExpanded
                          "
                        >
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
                  </ion-col>
                </ion-row>

                <ion-row>
                  <ion-col>
                    <CardOptionsExpand
                      :expanded="cardBorderAnimatedExpanded"
                      :border="{
                        active: cardBorderAnimatedExpanded,
                        type: 'animated',
                        color: 'danger',
                      }"
                    >
                      <template #header>
                        <ion-item
                          button
                          :lines="cardBorderAnimatedExpanded ? 'full' : 'none'"
                          @click="
                            cardBorderAnimatedExpanded =
                              !cardBorderAnimatedExpanded
                          "
                        >
                          <ion-label>Continuar?</ion-label>
                        </ion-item>
                      </template>

                      <template #content>
                        <ion-item
                          button
                          @click="cardBorderAnimatedExpanded = false"
                        >
                          <ion-label color="danger">Si</ion-label>
                        </ion-item>

                        <ion-item
                          button
                          @click="cardBorderAnimatedExpanded = false"
                        >
                          <ion-label>No</ion-label>
                        </ion-item>
                      </template>
                    </CardOptionsExpand>
                  </ion-col>
                </ion-row>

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
  IonRow,
  IonCol,
  IonText,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
} from "@ionic/vue";
import { ref } from "vue";

// components
import { CardOptionsExpand } from "ionic-extra-components";
import ComponentDocs from "./ComponentDocs.vue";
// end components

// vars
const tables = [
  {
    title: "Border",
    rows: [
      {
        label: "Descripción",
        value: "Define el borde del componente",
      },
      { label: "Atributo", value: "border" },
      {
        label: "Tipo",
        value: "object",
      },
      {
        label: "Por defecto",
        value: {
          active: false,
          type: "solid",
          color: "primary",
        },
      },
    ],
  },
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
const anatomy = [
  {
    header: "Header",
    content: "Este es el elemento que estara siempre visible",
  },
  {
    header: "Content",
    content: "Es el contenido que sera oculto.",
  },
];
const basicPhrase = ref("");
const basicPhraseExpanded = ref(false);
const basicTasksExpanded = ref(false);
const basicTasks = ref([
  { checked: false, task: "Tarea 1" },
  { checked: true, task: "Tarea 2" },
  { checked: false, task: "Tarea 3" },
]);
const cardBorderSolidExpanded = ref(false);
const cardBorderAnimatedExpanded = ref(false);
// end vars

// functions
</script>

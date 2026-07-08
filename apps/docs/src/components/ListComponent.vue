<template>
  <ComponentDocs :props="props" :anatomy="anatomy">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>{{ getTranslation({ key: "listComponent.introduction.title" }) }}</b>
              {{ getTranslation({ key: "listComponent.introduction.description" }) }}
            </ion-text>
          </p>
        </ion-col>
      </ion-row>
    </template>

    <template #examples>
      <section>
        <ion-row>
          <ion-col>
            <h2>{{ getTranslation({ key: "listComponent.examples.usage" }) }}</h2>
          </ion-col>
        </ion-row>

        <!-- List: Default -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "listComponent.examples.list.default" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{ getTranslation({ key: "listComponent.examples.list.description" }) }}
                    </ion-text>
                  </p>
                </section>

                <ListComponent
                  :input="{ placeholder: 'Escribe algo...' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
                  :elements="['Item 1', 'Item 2', 'Item 3']"
                />

                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetDefault"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Input: Fill -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "listComponent.examples.input.fill.title" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{ getTranslation({ key: "listComponent.examples.input.fill.description" }) }}
                    </ion-text>
                  </p>
                </section>

                <ListComponent
                  :input="{ placeholder: 'Elemento...', fill: 'solid' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <ListComponent
                  :input="{ placeholder: 'Elemento...', fill: 'outline' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetInputFill"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Input: Label -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "listComponent.examples.input.label.title" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{ getTranslation({ key: "listComponent.examples.input.label.description" }) }}
                    </ion-text>
                  </p>
                </section>

                <ListComponent
                  :input="{ label: 'Nuevo elemento', placeholder: 'Escribe algo...' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetInputLabel"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Input: Mode -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "listComponent.examples.input.mode.title" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{ getTranslation({ key: "listComponent.examples.input.mode.description" }) }}
                    </ion-text>
                  </p>
                </section>

                <ListComponent
                  :input="{ placeholder: 'Elemento...', mode: 'md' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <ListComponent
                  :input="{ placeholder: 'Elemento...', mode: 'ios' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetInputMode"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Button: Color -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "listComponent.examples.button.color.title" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{ getTranslation({ key: "listComponent.examples.button.color.description" }) }}
                    </ion-text>
                  </p>
                  <a href="https://ionicframework.com/docs/theming/colors" target="_blank">
                    <p>{{ getTranslation({ key: "buttonExpand.examples.color.documentation" }) }}</p>
                  </a>
                </section>

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'secondary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'success' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'warning' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'danger' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetButtonColor"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Button: Fill -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "listComponent.examples.button.fill.title" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{ getTranslation({ key: "listComponent.examples.button.fill.description" }) }}
                    </ion-text>
                  </p>
                </section>

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{ text: 'Agregar', fill: 'outline', color: 'primary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{ text: 'Agregar', fill: 'clear', color: 'primary' }"
                  :elements="['Item 1', 'Item 2']"
                />

                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetButtonFill"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Button: Icon -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "listComponent.examples.button.icon.title" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{ getTranslation({ key: "listComponent.examples.button.icon.description" }) }}
                    </ion-text>
                  </p>
                </section>

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{
text: 'Agregar', fill: 'solid', color: 'primary',
                    icon: { path: addOutline, position: 'start', type: 'icon' }
                  }"
                  :elements="['Item 1']"
                />

                <ListComponent
                  :input="{ placeholder: 'Elemento...' }"
                  :button="{
                    text: '', fill: 'solid', color: 'primary',
                    icon: { path: addOutline, position: 'start', type: 'icon' }
                  }"
                  :elements="['Item 1']"
                />

                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetButtonIcon"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Todo: Default -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "listComponent.examples.todo.default" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{ getTranslation({ key: "listComponent.examples.todo.description" }) }}
                    </ion-text>
                  </p>
                </section>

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

                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetTodoDefault"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </section>
    </template>
  </ComponentDocs>
</template>

<script setup lang="ts">
import { addOutline, logoVue } from "ionicons/icons";
import {
  IonRow,
  IonCol,
  IonText,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
} from "@ionic/vue";
import { computed } from "vue";
import { ListComponent, CardCode } from "@dowar/ionic-extra-vue";
import ComponentDocs from "./ComponentDocs.vue";

import snippetDefault from "./snippets/list-component-default.vue?raw"
import snippetInputFill from "./snippets/list-component-input-fill.vue?raw"
import snippetInputLabel from "./snippets/list-component-input-label.vue?raw"
import snippetInputMode from "./snippets/list-component-input-mode.vue?raw"
import snippetButtonColor from "./snippets/list-component-button-color.vue?raw"
import snippetButtonFill from "./snippets/list-component-button-fill.vue?raw"
import snippetButtonIcon from "./snippets/list-component-button-icon.vue?raw"
import snippetTodoDefault from "./snippets/list-component-todo-default.vue?raw"

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

const props = computed(() => [
  {
    name: getTranslation({ key: "listComponent.props.input.name" }),
    description: getTranslation({ key: "listComponent.props.input.description" }),
    attribute: "input",
    type: "object",
    default: '{ fill: "solid", placeholder: "Inserte texto" }',
  },
  {
    name: getTranslation({ key: "listComponent.props.button.name" }),
    description: getTranslation({ key: "listComponent.props.button.description" }),
    attribute: "button",
    type: "object",
    default: '{ text: "Agregar", fill: "solid", color: "primary" }',
  },
  {
    name: getTranslation({ key: "listComponent.props.elements.name" }),
    description: getTranslation({ key: "listComponent.props.elements.description" }),
    attribute: "elements",
    type: "string[] (list) | { checked: boolean, value: string }[] (todo)",
    default: "[]",
  },
]);

const anatomy = computed(() => [
  {
    attribute: "input",
    description: getTranslation({ key: "listComponent.anatomy.input.description" }),
    name: getTranslation({ key: "listComponent.anatomy.input.name" }),
  },
  {
    attribute: "button",
    description: getTranslation({ key: "listComponent.anatomy.button.description" }),
    name: getTranslation({ key: "listComponent.anatomy.button.name" }),
  },
  {
    attribute: "list",
    description: getTranslation({ key: "listComponent.anatomy.list.description" }),
    name: getTranslation({ key: "listComponent.anatomy.list.name" }),
  },
]);

function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
</script>

<style scoped>
.sect-component-description {
  margin-bottom: 16px;
}
</style>
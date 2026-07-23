<template>
  <DocsPageLayout>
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
        <section class="example-section">
          <ion-row>
            <ion-col>
              <h3>{{ getTranslation({ key: "listComponent.examples.list.default" }) }}</h3>
            </ion-col>
          </ion-row>
          <ion-row>
            <ion-col>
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
                :prettier-format="true"
                :code="snippetDefault"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- Input: Fill -->
        <section class="example-section">
          <ion-row>
            <ion-col>
              <h3>{{ getTranslation({ key: "listComponent.examples.input.fill.title" }) }}</h3>
            </ion-col>
          </ion-row>
          <ion-row>
            <ion-col>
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
                :prettier-format="true"
                :code="snippetInputFill"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- Input: Label -->
        <section class="example-section">
          <ion-row>
            <ion-col>
              <h3>{{ getTranslation({ key: "listComponent.examples.input.label.title" }) }}</h3>
            </ion-col>
          </ion-row>
          <ion-row>
            <ion-col>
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
                :prettier-format="true"
                :code="snippetInputLabel"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- Input: Mode -->
        <section class="example-section">
          <ion-row>
            <ion-col>
              <h3>{{ getTranslation({ key: "listComponent.examples.input.mode.title" }) }}</h3>
            </ion-col>
          </ion-row>
          <ion-row>
            <ion-col>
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
                :prettier-format="true"
                :code="snippetInputMode"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- Button: Color -->
        <section class="example-section">
          <ion-row>
            <ion-col>
              <h3>{{ getTranslation({ key: "listComponent.examples.button.color.title" }) }}</h3>
            </ion-col>
          </ion-row>
          <ion-row>
            <ion-col>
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
                :prettier-format="true"
                :code="snippetButtonColor"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- Button: Fill -->
        <section class="example-section">
          <ion-row>
            <ion-col>
              <h3>{{ getTranslation({ key: "listComponent.examples.button.fill.title" }) }}</h3>
            </ion-col>
          </ion-row>
          <ion-row>
            <ion-col>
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
                :prettier-format="true"
                :code="snippetButtonFill"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- Button: Icon -->
        <section class="example-section">
          <ion-row>
            <ion-col>
              <h3>{{ getTranslation({ key: "listComponent.examples.button.icon.title" }) }}</h3>
            </ion-col>
          </ion-row>
          <ion-row>
            <ion-col>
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
                :prettier-format="true"
                :code="snippetButtonIcon"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- Todo: Default -->
        <section class="example-section">
          <ion-row>
            <ion-col>
              <h3>{{ getTranslation({ key: "listComponent.examples.todo.default" }) }}</h3>
            </ion-col>
          </ion-row>
          <ion-row>
            <ion-col>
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
                :prettier-format="true"
                :code="snippetTodoDefault"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>
      </section>
    </template>
    <template #playground>
      <ComponentPlayground
        component-name="ListComponent"
        :example-code="playgroundCode"
      >
        <template #controls>
          <ion-grid>
            <ion-row>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">Mode</ion-label>
                  <ion-select v-model="playgroundState.mode" interface="popover">
                    <ion-select-option value="list">List</ion-select-option>
                    <ion-select-option value="todo">Todo</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'listComponent.props.input.name' })}}
                    fill</ion-label>
                  <ion-select v-model="playgroundState.inputFill" interface="popover">
                    <ion-select-option value="solid">Solid</ion-select-option>
                    <ion-select-option value="outline">Outline</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
            </ion-row>
            <ion-row>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'listComponent.props.button.name' })}}
                    fill</ion-label>
                  <ion-select v-model="playgroundState.buttonFill" interface="popover">
                    <ion-select-option value="solid">Solid</ion-select-option>
                    <ion-select-option value="outline">Outline</ion-select-option>
                    <ion-select-option value="clear">Clear</ion-select-option>
                    <ion-select-option value="default">Default</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'listComponent.props.button.name' })}}
                    color</ion-label>
                  <ion-select v-model="playgroundState.buttonColor" interface="popover">
                    <ion-select-option v-for="c in colors" :key="c" :value="c">{{ c }}</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
            </ion-row>
            <ion-item>
              <ion-label position="stacked">{{ getTranslation({ key: 'listComponent.props.button.name' })}}
                text</ion-label>
              <ion-input v-model="playgroundState.buttonText" placeholder="Agregar" />
            </ion-item>
            <ion-item>
              <ion-label position="stacked">{{ getTranslation({ key: 'listComponent.props.input.name' })}}
                placeholder</ion-label>
              <ion-input v-model="playgroundState.inputPlaceholder" placeholder="Escribe algo..." />
            </ion-item>
          </ion-grid>
        </template>

        <template #preview>
          <ListComponent
            :mode="playgroundState.mode"
            :input="{ placeholder: playgroundState.inputPlaceholder, fill: playgroundState.inputFill }"
            :button="{ text: playgroundState.buttonText, fill: playgroundState.buttonFill, color: playgroundState.buttonColor }"
            :elements="playgroundState.mode === 'todo'
              ? [{ checked: false, value: 'Tarea 1' }, { checked: true, value: 'Tarea completada' }, { checked: false, value: 'Tarea 3' }]
              : ['Item 1', 'Item 2', 'Item 3']"
          />
        </template>
      </ComponentPlayground>
    </template>
  </ComponentDocs>
</DocsPageLayout>
</template>

<script setup lang="ts">
import DocsPageLayout from "./DocsPageLayout.vue"
import { addOutline, logoVue } from "ionicons/icons";
import {
  IonRow,
  IonCol,
  IonText,
  IonIcon,
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonGrid,
  IonItem,
  IonLabel,
  IonInput,
} from "@ionic/vue";
import { computed, reactive } from "vue";
import { ListComponent, CardCode } from "@dowar/ionic-extra-vue";
import ComponentDocs from "./ComponentDocs.vue";
import ComponentPlayground from "./ComponentPlayground.vue";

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

// playground state
type IonicColor = 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'danger' | 'light' | 'medium' | 'dark'
const playgroundState = reactive<{
  mode: 'list' | 'todo'
  inputFill: 'solid' | 'outline'
  inputPlaceholder: string
  buttonFill: 'solid' | 'outline' | 'clear' | 'default'
  buttonColor: IonicColor
  buttonText: string
}>({
  mode: 'list',
  inputFill: 'solid',
  inputPlaceholder: 'Escribe algo...',
  buttonFill: 'solid',
  buttonColor: 'primary',
  buttonText: 'Agregar',
});
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark'];
const playgroundCode = `<template>
  <ListComponent
    :input="{ placeholder: 'Escribe algo...' }"
    :button="{ text: 'Agregar', fill: 'solid', color: 'primary' }"
    :elements="['Item 1', 'Item 2', 'Item 3']"
  />
</template>

<script setup lang="ts">
import { ListComponent } from '@dowar/ionic-extra-vue'
<\/script>`;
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

.example-section {
  margin-bottom: 32px;
}
</style>
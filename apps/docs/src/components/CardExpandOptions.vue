<template>
  <ComponentDocs :props="props" :anatomy="anatomy">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>{{
                getTranslation({ key: "cardExpandOptions.introduction.title" })
              }}</b>
              {{
                getTranslation({
                  key: "cardExpandOptions.introduction.description",
                })
              }}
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
            <h2>
              {{ getTranslation({ key: "cardExpandOptions.examples.usage" }) }}
            </h2>
          </ion-col>
        </ion-row>

        <!-- basic -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>{{
                  getTranslation({ key: "cardExpandOptions.examples.default" })
                }}</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "cardExpandOptions.examples.defaultDescription",
                        })
                      }}
                    </ion-text>
                  </p>
                </section>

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
                <CardCode
                  language="vue"
                  :prettier-format="true"
                  :code="snippetBasic">
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- border -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>{{
                  getTranslation({
                    key: "cardExpandOptions.examples.border.title",
                  })
                }}</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "cardExpandOptions.examples.border.description",
                        })
                      }}
                    </ion-text>
                  </p>

                  <a
                    href="https://ionicframework.com/docs/theming/colors"
                    target="_blank"
                  >
                    <p>
                      {{
                        getTranslation({
                          key: "cardExpandOptions.examples.border.documentation",
                        })
                      }}
                    </p>
                  </a>
                </section>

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
                <CardCode
                  language="vue"
                  :prettier-format="true"
                  :code="snippetAnimated">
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
    <template #playground>
      <ComponentPlayground
        component-name="CardOptionsExpand"
        :props-doc="playgroundProps"
        :example-code="playgroundCode"
        hide-props-doc
      >
        <template #controls>
          <ion-grid>
            <ion-row>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'cardExpandOptions.props.expanded.name' }) }}</ion-label>
                  <ion-toggle v-model="playgroundState.expanded" checked-color="success" />
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'cardExpandOptions.props.border.name' })}}
                    (active)</ion-label>
                  <ion-toggle v-model="playgroundState.borderActive" checked-color="success" />
                </ion-item>
              </ion-col>
            </ion-row>
            <ion-row>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">Border type</ion-label>
                  <ion-select v-model="playgroundState.borderType" interface="popover">
                    <ion-select-option value="solid">Solid</ion-select-option>
                    <ion-select-option value="animated">Animated</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">Border color</ion-label>
                  <ion-select v-model="playgroundState.borderColor" interface="popover">
                    <ion-select-option v-for="c in colors" :key="c" :value="c">{{ c }}</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
            </ion-row>
          </ion-grid>
        </template>

        <template #preview>
          <CardOptionsExpand
            :expanded="playgroundState.expanded"
            :border="{ active: playgroundState.borderActive, type: playgroundState.borderType, color: playgroundState.borderColor }"
          >
            <template #header>
              <ion-item button @click="playgroundState.expanded = !playgroundState.expanded">
                <ion-label>Opciones</ion-label>
                <ion-icon :icon="playgroundState.expanded ? chevronUpOutline : chevronDownOutline" slot="end" />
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
        </template>
      </ComponentPlayground>
    </template>
  </ComponentDocs>
</template>

<script setup lang="ts">
import { IonRow, IonCol, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonCheckbox, IonLabel, IonToggle, IonSelect, IonSelectOption, IonGrid, IonIcon } from "@ionic/vue";
import { computed, reactive, ref } from "vue";

// components
import { CardOptionsExpand, CardCode } from "@dowar/ionic-extra-vue";
import ComponentDocs from "./ComponentDocs.vue";
import ComponentPlayground from "./ComponentPlayground.vue";
import { logoVue, chevronUpOutline, chevronDownOutline } from "ionicons/icons";
import snippetBasic from "./snippets/card-expand-border-basic.vue?raw"
import snippetAnimated from "./snippets/card-expand-border-animated.vue?raw"
// end components

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

// vars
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

// playground state
const playgroundState = reactive({
  expanded: false,
  borderActive: false,
  borderType: 'solid' as const,
  borderColor: 'primary' as const,
});
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark'];
const playgroundCode = `<template>
  <CardOptionsExpand>
    <template #header>
      <ion-item button>
        <ion-label>Opciones</ion-label>
        <ion-icon :icon="chevronDownOutline" slot="end" />
      </ion-item>
    </template>
    <template #content>
      <ion-item button>
        <ion-label>Opci\u00f3n 1</ion-label>
      </ion-item>
    </template>
  </CardOptionsExpand>
</template>

<script setup lang="ts">
import { CardOptionsExpand } from '@dowar/ionic-extra-vue'
import { chevronDownOutline } from 'ionicons/icons'
<\/script>`;
const playgroundProps = computed(() => [
  {
    name: getTranslation({ key: "cardExpandOptions.props.expanded.name" }),
    description: getTranslation({ key: "cardExpandOptions.props.expanded.description" }),
    type: "boolean",
    default: "false",
  },
  {
    name: getTranslation({ key: "cardExpandOptions.props.border.name" }),
    description: getTranslation({ key: "cardExpandOptions.props.border.description" }),
    type: "{ active: boolean; type: 'solid' | 'animated'; color: string }",
    default: '{ active: false, type: "solid", color: "primary" }',
  },
]);

// life
const props = computed(() => [
  {
    name: getTranslation({ key: "cardExpandOptions.props.border.name" }),
    description: getTranslation({
      key: "cardExpandOptions.props.border.description",
    }),
    attribute: "border",
    type: "object",
    default: JSON.stringify({
      active: false,
      type: "solid",
      color: "primary",
    }),
  },
  {
    name: getTranslation({ key: "cardExpandOptions.props.expanded.name" }),
    description: getTranslation({
      key: "cardExpandOptions.props.expanded.description",
    }),
    attribute: "expanded",
    type: "boolean",
    default: "false",
  },
]);

const anatomy = computed(() => [
  {
    attribute: "header",
    description: getTranslation({
      key: "cardExpandOptions.anatomy.header.description",
    }),
    name: getTranslation({ key: "cardExpandOptions.anatomy.header.name" }),
  },
  {
    attribute: "content",
    description: getTranslation({
      key: "cardExpandOptions.anatomy.content.description",
    }),
    name: getTranslation({ key: "cardExpandOptions.anatomy.content.name" }),
  },
]);
// end life

// functions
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

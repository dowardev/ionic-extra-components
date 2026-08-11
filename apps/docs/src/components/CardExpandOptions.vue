<template>
  <DocsPageLayout>
    <ComponentDocs
      :props="props"
      :anatomy="anatomy"
      :title="getTranslation({ key: 'cardExpandOptions.introduction.title' })"
      :description="getTranslation({ key: 'cardExpandOptions.introduction.description' })"
    >
      <template #examples>
        <!-- example -->
        <section>
          <!-- use -->
          <h2>
            {{ getTranslation({ key: "cardExpandOptions.examples.usage" }) }}
          </h2>

          <!-- basic -->
          <section class="example-section">
            <h3>{{ getTranslation({ key: "cardExpandOptions.examples.default" }) }}</h3>

            <ion-row>
              <ion-col>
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
                        <ion-item
                          button
                          :aria-expanded="basicPhraseExpanded"
                          lines="none"
                          @click="basicPhraseExpanded = !basicPhraseExpanded"
                          @keydown.enter.space.prevent="basicPhraseExpanded = !basicPhraseExpanded"
                        >
                          <ion-label>Frase: {{ basicPhrase }}</ion-label>
                          <ion-icon
                            slot="end"
                            :icon="basicPhraseExpanded ? chevronUpOutline : chevronDownOutline"
                            aria-hidden="true"
                          />
                        </ion-item>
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
                        <ion-item
                          button
                          :aria-expanded="basicTasksExpanded"
                          lines="none"
                          @click="basicTasksExpanded = !basicTasksExpanded"
                          @keydown.enter.space.prevent="basicTasksExpanded = !basicTasksExpanded"
                        >
                          <ion-label>Tareas</ion-label>
                          <ion-icon
                            slot="end"
                            :icon="basicTasksExpanded ? chevronUpOutline : chevronDownOutline"
                            aria-hidden="true"
                          />
                        </ion-item>
                      </template>

                      <template #content>
                        <ion-item
                          v-for="(task, indexTask) in basicTasks"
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

                <!-- code -->
                <CardCode
                  :shadow="false"
                  language="vue"
                  :prettier-format="true"
                  :border="true"
                  :code="snippetBasic"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-col>
            </ion-row>
          </section>

          <!-- border -->
          <section class="example-section">
            <h3>
              {{
                getTranslation({
                  key: "cardExpandOptions.examples.border.title",
                })
              }}
            </h3>

            <ion-row>
              <ion-col>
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
                    rel="noopener noreferrer"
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
                        <ion-item
                          button
                          :aria-expanded="cardBorderSolidExpanded"
                          lines="none"
                          @click="cardBorderSolidExpanded = !cardBorderSolidExpanded"
                          @keydown.enter.space.prevent="
                            cardBorderSolidExpanded = !cardBorderSolidExpanded
                          "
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
                          v-for="(task, indexTask) in basicTasks"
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
                      :border="{
                        active: cardBorderAnimatedExpanded,
                        type: 'animated',
                        color: 'danger',
                      }"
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
                            :icon="
                              cardBorderAnimatedExpanded ? chevronUpOutline : chevronDownOutline
                            "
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

                <!-- code -->
                <CardCode
                  :shadow="false"
                  language="vue"
                  :prettier-format="true"
                  :border="true"
                  :code="snippetAnimated"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-col>
            </ion-row>
          </section>

          <!-- shadow -->
          <section class="example-section">
            <h3>
              {{
                getTranslation({
                  key: "cardExpandOptions.examples.shadow.title",
                })
              }}
            </h3>

            <ion-row>
              <ion-col>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "cardExpandOptions.examples.shadow.description",
                        })
                      }}
                    </ion-text>
                  </p>
                </section>

                <ion-row>
                  <ion-col>
                    <CardOptionsExpand
                      :expanded="cardShadowTrueExpanded"
                      :shadow="true"
                    >
                      <template #header>
                        <ion-item
                          button
                          :aria-expanded="cardShadowTrueExpanded"
                          lines="none"
                          @click="cardShadowTrueExpanded = !cardShadowTrueExpanded"
                          @keydown.enter.space.prevent="
                            cardShadowTrueExpanded = !cardShadowTrueExpanded
                          "
                        >
                          <ion-label>Opciones con sombra</ion-label>
                          <ion-icon
                            slot="end"
                            :icon="
                              cardShadowTrueExpanded ? chevronUpOutline : chevronDownOutline
                            "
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
                    <CardOptionsExpand
                      :expanded="cardShadowFalseExpanded"
                      :shadow="false"
                    >
                      <template #header>
                        <ion-item
                          button
                          :aria-expanded="cardShadowFalseExpanded"
                          lines="none"
                          @click="cardShadowFalseExpanded = !cardShadowFalseExpanded"
                          @keydown.enter.space.prevent="
                            cardShadowFalseExpanded = !cardShadowFalseExpanded
                          "
                        >
                          <ion-label>Opciones sin sombra</ion-label>
                          <ion-icon
                            slot="end"
                            :icon="
                              cardShadowFalseExpanded ? chevronUpOutline : chevronDownOutline
                            "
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

                <!-- code -->
                <CardCode
                  :shadow="false"
                  language="vue"
                  :prettier-format="true"
                  :border="true"
                  :code="snippetShadow"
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
        <ComponentPlayground component-name="CardOptionsExpand" :example-code="playgroundCode">
          <template #controls>
            <ion-grid>
              <ion-row>
                <ion-col size="12" size-md="6">
                  <ion-item>
                    <ion-label position="stacked">{{
                      getTranslation({ key: "cardExpandOptions.props.expanded.name" })
                    }}</ion-label>
                    <ion-toggle v-model="playgroundState.expanded" />
                  </ion-item>
                </ion-col>

                <ion-col size="12" size-md="6">
                  <ion-item>
                    <ion-label position="stacked"
                      >{{
                        getTranslation({ key: "cardExpandOptions.props.border.name" })
                      }}
                      (active)</ion-label
                    >
                    <ion-toggle v-model="playgroundState.borderActive" />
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
                      <ion-select-option v-for="c in colors" :key="c" :value="c">{{
                        c
                      }}</ion-select-option>
                    </ion-select>
                  </ion-item>
                </ion-col>
              </ion-row>

              <ion-row>
                <ion-col size="12" size-md="6">
                  <ion-item>
                    <ion-label position="stacked">{{
                      getTranslation({ key: "cardExpandOptions.props.shadow.name" })
                    }}</ion-label>
                    <ion-toggle v-model="playgroundState.shadow" />
                  </ion-item>
                </ion-col>
              </ion-row>
            </ion-grid>
          </template>

          <template #preview>
            <CardOptionsExpand
              :expanded="playgroundState.expanded"
              :shadow="playgroundState.shadow"
              :border="{
                active: playgroundState.borderActive,
                type: playgroundState.borderType,
                color: playgroundState.borderColor,
              }"
            >
              <template #header>
                <ion-item button @click="playgroundState.expanded = !playgroundState.expanded">
                  <ion-label>Opciones</ion-label>
                  <ion-icon
                    slot="end"
                    :icon="playgroundState.expanded ? chevronUpOutline : chevronDownOutline"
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
          </template>
        </ComponentPlayground>
      </template>
    </ComponentDocs>
  </DocsPageLayout>
</template>

<script setup lang="ts">
import DocsPageLayout from "./DocsPageLayout.vue";
import {
  IonRow,
  IonCol,
  IonItem,
  IonCheckbox,
  IonLabel,
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonGrid,
  IonIcon,
} from "@ionic/vue";
import { computed, reactive, ref } from "vue";

// components
import { CardOptionsExpand, CardCode } from "@dowar/ionic-extra-vue";
import ComponentDocs from "./ComponentDocs.vue";
import ComponentPlayground from "./ComponentPlayground.vue";
import { logoVue, chevronUpOutline, chevronDownOutline } from "ionicons/icons";
import snippetBasic from "./snippets/card-expand-border-basic.vue?raw";
import snippetAnimated from "./snippets/card-expand-border-animated.vue?raw";
import snippetShadow from "./snippets/card-expand-shadow.vue?raw";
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
const cardShadowTrueExpanded = ref(false);
const cardShadowFalseExpanded = ref(false);

// playground state
const playgroundState = reactive({
  expanded: false,
  shadow: true,
  borderActive: false,
  borderType: "solid" as const,
  borderColor: "primary" as const,
});
const colors = [
  "primary",
  "secondary",
  "tertiary",
  "success",
  "warning",
  "danger",
  "light",
  "medium",
  "dark",
];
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
<\u002Fscript>`;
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
  {
    name: getTranslation({ key: "cardExpandOptions.props.shadow.name" }),
    description: getTranslation({
      key: "cardExpandOptions.props.shadow.description",
    }),
    attribute: "shadow",
    type: "boolean",
    default: "true",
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

.example-section {
  margin-bottom: 32px;
}
</style>

<template>
  <DocsPageLayout>
  <ComponentDocs
    :anatomy
    :props
    :title="getTranslation({ key: 'buttonExpand.introduction.title' })"
    :description="`${getTranslation({ key: 'buttonExpand.introduction.description' })} expandirse`"
  >

    <template #examples>
      <!-- example -->
      <section>
        <!-- use -->
        <h2>
          {{ getTranslation({ key: "buttonExpand.examples.usage" }) }}
        </h2>

        <!-- basic -->
        <section class="example-section">
          <h3>
            {{ getTranslation({ key: "buttonExpand.examples.default" }) }}
          </h3>

          <ion-row>
            <ion-col>
              <LoadButton
                :status="statusButtonBasic"
                @click="toggleButton({ name: 'basic' })"
              >
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <!-- code -->
              <CardCode :shadow="false"
                language="vue"
                :prettier-format="true"
                :border="true"
                :code="snippetDefault"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- color -->
        <section class="example-section">
          <h3>
            {{
              getTranslation({ key: "buttonExpand.examples.color.title" })
            }}
          </h3>

          <ion-row>
            <ion-col>
              <section class="sect-component-description">
                <p>
                  <ion-text>
                    {{
                      getTranslation({
                        key: "buttonExpand.examples.color.description",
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
                        key: "buttonExpand.examples.color.documentation",
                      })
                    }}
                  </p>
                </a>
              </section>

              <LoadButton
                color="primary"
                :status="statusButtonColor.example1"
                @click="toggleButtonColor({ name: 'example1' })"
              >
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <LoadButton
                color="success"
                :status="statusButtonColor.example2"
                @click="toggleButtonColor({ name: 'example2' })"
              >
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <LoadButton
                color="danger"
                :status="statusButtonColor.example3"
                @click="toggleButtonColor({ name: 'example3' })"
              >
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <!-- code -->
              <CardCode :shadow="false"
                language="vue"
                :prettier-format="true"
                :border="true"
                :code="snippetColor"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- mode -->
        <section class="example-section">
          <h3>
            {{
              getTranslation({ key: "buttonExpand.examples.mode.title" })
            }}
          </h3>

          <ion-row>
            <ion-col>
              <section class="sect-component-description">
                <p>
                  <ion-text>
                    {{
                      getTranslation({
                        key: "buttonExpand.examples.mode.description",
                      })
                    }}
                  </ion-text>
                </p>
              </section>

              <LoadButton
                :mode="'md'"
                :status="statusButtonMode.example1"
                @click="toggleButtonMode({ name: 'example1' })"
              >
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <LoadButton
                :mode="'ios'"
                :status="statusButtonMode.example2"
                @click="toggleButtonMode({ name: 'example2' })"
              >
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <!-- code -->
              <CardCode :shadow="false"
                language="vue"
                :prettier-format="true"
                :border="true"
                :code="snippetMode"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- disabled -->
        <section class="example-section">
          <h3>
            {{
              getTranslation({
                key: "buttonExpand.examples.disabled.title",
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
                        key: "buttonExpand.examples.disabled.description",
                      })
                    }}
                  </ion-text>
                </p>
              </section>

              <LoadButton :disabled="true">
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <!-- code -->
              <CardCode :shadow="false"
                language="vue"
                :prettier-format="true"
                :border="true"
                :code="snippetDisabled"
              >
                <template #icon>
                  <ion-icon :icon="logoVue"> </ion-icon>
                </template>
              </CardCode>
            </ion-col>
          </ion-row>
        </section>

        <!-- fill -->
        <section class="example-section">
          <h3>
            {{
              getTranslation({ key: "buttonExpand.examples.fill.title" })
            }}
          </h3>

          <ion-row>
            <ion-col>
              <section class="sect-component-description">
                <p>
                  <ion-text>
                    {{
                      getTranslation({
                        key: "buttonExpand.examples.fill.description",
                      })
                    }}
                  </ion-text>
                </p>
              </section>

              <LoadButton
                :fill="'solid'"
                :status="statusButtonFill.example1"
                @click="toggleButtonFill({ name: 'example1' })"
              >
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <LoadButton
                :fill="'clear'"
                :status="statusButtonFill.example2"
                @click="toggleButtonFill({ name: 'example2' })"
              >
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <LoadButton
                :fill="'outline'"
                :status="statusButtonFill.example3"
                @click="toggleButtonFill({ name: 'example3' })"
              >
                <template #icon-start>
                  <ion-icon :icon="refreshOutline"></ion-icon>
                </template>

                <template #message>{{ getTranslation({ key: "buttonExpand.examples.message" }) }}</template>
              </LoadButton>

              <!-- code -->
              <CardCode :shadow="false"
                language="vue"
                :prettier-format="true"
                :border="true"
                :code="snippetFill"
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
        component-name="LoadButton"
        :example-code="playgroundCode"
      >
        <template #controls>
          <ion-grid>
            <ion-row>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'buttonExpand.props.color.name' }) }}</ion-label>
                  <ion-select v-model="playgroundState.color" interface="popover">
                    <ion-select-option v-for="c in colors" :key="c" :value="c">{{ c }}</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'buttonExpand.props.fill.name' }) }}</ion-label>
                  <ion-select v-model="playgroundState.fill" interface="popover">
                    <ion-select-option value="solid">Solid</ion-select-option>
                    <ion-select-option value="outline">Outline</ion-select-option>
                    <ion-select-option value="clear">Clear</ion-select-option>
                    <ion-select-option value="default">Default</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
            </ion-row>

            <ion-row>
              <ion-col size="12" size-md="4">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'buttonExpand.props.mode.name' }) }}</ion-label>
                  <ion-select v-model="playgroundState.mode" interface="popover">
                    <ion-select-option value="md">MD (Material)</ion-select-option>
                    <ion-select-option value="ios">iOS</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="4">
                <ion-item>
                  <ion-toggle
                    v-model="playgroundState.shadow"
                    label="Shadow"
                    label-placement="end"
                  />
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="4">
                <ion-item>
                  <ion-toggle
                    v-model="playgroundState.disabled"
                    checked-color="danger"
                    :label="getTranslation({ key: 'buttonExpand.props.disabled.name' })"
                    label-placement="end"
                  />
                </ion-item>
              </ion-col>
            </ion-row>

            <ion-row>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-toggle
                    v-model="playgroundState.status"
                    :label="getTranslation({ key: 'buttonExpand.playground.statusExpanded' })"
                    label-placement="end"
                  />
                </ion-item>
              </ion-col>
            </ion-row>

            <ion-item>
              <ion-label position="stacked">Slot icon-start</ion-label>
              <ion-input v-model="playgroundState.iconStart" :placeholder="getTranslation({ key: 'buttonExpand.playground.iconStartPlaceholder' })" autocomplete="off" />
            </ion-item>

            <ion-item>
              <ion-label position="stacked">Slot message</ion-label>
              <ion-input v-model="playgroundState.messageSlot" :placeholder="getTranslation({ key: 'buttonExpand.playground.messageSlotPlaceholder' })" autocomplete="off" />
            </ion-item>

            <ion-item>
              <ion-label position="stacked">Slot icon-end</ion-label>
              <ion-input v-model="playgroundState.iconEnd" :placeholder="getTranslation({ key: 'buttonExpand.playground.iconEndPlaceholder' })" autocomplete="off" />
            </ion-item>
          </ion-grid>
        </template>

        <template #preview>
          <LoadButton
            :color="playgroundState.color"
            :fill="playgroundState.fill"
            :mode="playgroundState.mode"
            :shadow="playgroundState.shadow"
            :disabled="playgroundState.disabled"
            :status="playgroundState.status"
          >
            <template #icon-start>
              <ion-icon :icon="playgroundState.iconStart || refreshOutline" />
            </template>
            <template #message>{{ playgroundState.messageSlot }}</template>
            <template #icon-end>
              <ion-icon :icon="playgroundState.iconEnd" v-if="playgroundState.iconEnd" />
            </template>
          </LoadButton>
        </template>
      </ComponentPlayground>
    </template>
  </ComponentDocs>
</DocsPageLayout>
</template>

<script setup lang="ts">
import DocsPageLayout from "./DocsPageLayout.vue"
import { logoVue, refreshOutline } from "ionicons/icons";
import { computed, reactive, ref } from "vue";
import {
  IonRow,
  IonCol,
  IonIcon,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonToggle,
  IonInput,
  IonGrid,
} from "@ionic/vue";
import { LoadButton, CardCode } from "@dowar/ionic-extra-vue";
import ComponentDocs from "./ComponentDocs.vue";
import ComponentPlayground from "./ComponentPlayground.vue";
import snippetDefault from "./snippets/button-expand-default.vue?raw"
import snippetColor from "./snippets/button-expand-color.vue?raw"
import snippetMode from "./snippets/button-expand-mode.vue?raw"
import snippetDisabled from "./snippets/button-expand-disabled.vue?raw"
import snippetFill from "./snippets/button-expand-fill.vue?raw"

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

// vars
const statusButtonBasic = ref(false);
const statusButtonColor = reactive({
  example1: false,
  example2: false,
  example3: false,
});
const statusButtonMode = reactive({
  example1: false,
  example2: false,
  example3: false,
});
const statusButtonFill = reactive({
  example1: false,
  example2: false,
  example3: false,
});

// playground state
const playgroundState = reactive({
  color: 'primary' as const,
  fill: 'solid' as const,
  mode: 'md' as const,
  disabled: false,
  shadow: true,
  status: false,
  iconStart: refreshOutline,
  messageSlot: 'Hola mundo',
  iconEnd: '',
});
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark'];
const playgroundCode = `<template>
  <LoadButton
    :status="isLoading"
    color="primary"
    fill="solid"
    @click="handleClick"
  >
    <template #icon-start>
      <ion-icon :icon="refreshOutline" />
    </template>
    <template #message>Guardando cambios...</template>
  </LoadButton>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { LoadButton } from '@dowar/ionic-extra-vue'
import { refreshOutline } from 'ionicons/icons'

const isLoading = ref(false)

async function handleClick() {
  isLoading.value = true
  await new Promise(r => setTimeout(r, 2000))
  isLoading.value = false
}
<\u002Fscript>`;

// computed props
const props = computed(() => [
  {
    name: getTranslation({ key: "buttonExpand.props.color.name" }),
    description: getTranslation({
      key: "buttonExpand.props.color.description",
    }),
    attribute: "color",
    type: '"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined',
    default: "primary",
  },
  {
    name: getTranslation({ key: "buttonExpand.props.disabled.name" }),
    description: getTranslation({
      key: "buttonExpand.props.disabled.description",
    }),
    attribute: "disabled",
    type: "boolean",
    default: "false",
  },
  {
    name: getTranslation({ key: "buttonExpand.props.mode.name" }),
    description: getTranslation({ key: "buttonExpand.props.mode.description" }),
    attribute: "mode",
    type: '"ios" ｜ "md"',
    default: "md",
  },
  {
    name: getTranslation({ key: "buttonExpand.props.fill.name" }),
    description: getTranslation({ key: "buttonExpand.props.fill.description" }),
    attribute: "fill",
    type: '"clear" ｜ "default" ｜ "outline" ｜ "solid" ｜ undefined',
    default: "solid",
  },
]);

const anatomy = computed(() => [
  {
    attribute: "icon-start",
    description: getTranslation({
      key: "buttonExpand.anatomy.iconStart.description",
    }),
    name: getTranslation({ key: "buttonExpand.anatomy.iconStart.name" }),
  },
  {
    attribute: "icon-end",
    description: getTranslation({
      key: "buttonExpand.anatomy.iconEnd.description",
    }),
    name: getTranslation({ key: "buttonExpand.anatomy.iconEnd.name" }),
  },
  {
    attribute: "message",
    description: getTranslation({
      key: "buttonExpand.anatomy.message.description",
    }),
    name: getTranslation({ key: "buttonExpand.anatomy.message.name" }),
  },
]);

// functions
function toggleButton(params: { name: string }) {
  const { name } = params;
  if (name === "basic") statusButtonBasic.value = !statusButtonBasic.value;
}

function toggleButtonColor(params: { name: string }) {
  const { name } = params;
  if (name === "example1")
    statusButtonColor.example1 = !statusButtonColor.example1;
  if (name === "example2")
    statusButtonColor.example2 = !statusButtonColor.example2;
  if (name === "example3")
    statusButtonColor.example3 = !statusButtonColor.example3;
}

function toggleButtonMode(params: { name: string }) {
  const { name } = params;
  if (name === "example1")
    statusButtonMode.example1 = !statusButtonMode.example1;
  if (name === "example2")
    statusButtonMode.example2 = !statusButtonMode.example2;
  if (name === "example3")
    statusButtonMode.example3 = !statusButtonMode.example3;
}

function toggleButtonFill(params: { name: string }) {
  const { name } = params;
  if (name === "example1")
    statusButtonFill.example1 = !statusButtonFill.example1;
  if (name === "example2")
    statusButtonFill.example2 = !statusButtonFill.example2;
  if (name === "example3")
    statusButtonFill.example3 = !statusButtonFill.example3;
}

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

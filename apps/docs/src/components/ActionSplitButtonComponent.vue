<template>
  <ComponentDocs :anatomy :props>
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>{{
                getTranslation({ key: "actionSplitButton.introduction.title" })
              }}</b>
              {{
                getTranslation({ key: "actionSplitButton.introduction.description" })
              }}
            </ion-text>
          </p>
        </ion-col>
      </ion-row>
    </template>

    <template #examples>
      <section>
        <ion-row>
          <ion-col>
            <h2>
              {{ getTranslation({ key: "actionSplitButton.examples.usage" }) }}
            </h2>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "actionSplitButton.examples.default" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <ActionSplitButton :label="getTranslation({ key: 'actionSplitButton.examples.defaultOptions.save' })" @click="handleClick">
                  <template #popover-content>
                    <ion-list>
                      <ion-item button>{{ getTranslation({ key: 'actionSplitButton.examples.defaultOptions.saveAs' }) }}</ion-item>
                      <ion-item button>{{ getTranslation({ key: 'actionSplitButton.examples.defaultOptions.export' }) }}</ion-item>
                    </ion-list>
                  </template>
                </ActionSplitButton>

                <CardCode
                  language="vue"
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

        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{
                    getTranslation({ key: "actionSplitButton.examples.color.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "actionSplitButton.examples.color.description",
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
                          key: "actionSplitButton.examples.color.documentation",
                        })
                      }}
                    </p>
                  </a>
                </section>

                <ActionSplitButton label="Primary" color="primary" @click="handleClick">
                  <template #popover-content>
                    <ion-list>
                      <ion-item button>{{ getTranslation({ key: 'actionSplitButton.examples.defaultOptions.option' }) }}</ion-item>
                    </ion-list>
                  </template>
                </ActionSplitButton>

                <ActionSplitButton label="Success" color="success" @click="handleClick">
                  <template #popover-content>
                    <ion-list>
                      <ion-item button>{{ getTranslation({ key: 'actionSplitButton.examples.defaultOptions.option' }) }}</ion-item>
                    </ion-list>
                  </template>
                </ActionSplitButton>

                <ActionSplitButton label="Danger" color="danger" @click="handleClick">
                  <template #popover-content>
                    <ion-list>
                      <ion-item button>{{ getTranslation({ key: 'actionSplitButton.examples.defaultOptions.option' }) }}</ion-item>
                    </ion-list>
                  </template>
                </ActionSplitButton>

                <CardCode
                  language="vue"
                  :prettier-format="true"
                  :code="snippetColor"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{
                    getTranslation({ key: "actionSplitButton.examples.fill.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "actionSplitButton.examples.fill.description",
                        })
                      }}
                    </ion-text>
                  </p>
                </section>

                <ActionSplitButton label="Solid" fill="solid" @click="handleClick">
                  <template #popover-content>
                    <ion-list>
                      <ion-item button>{{ getTranslation({ key: 'actionSplitButton.examples.defaultOptions.option' }) }}</ion-item>
                    </ion-list>
                  </template>
                </ActionSplitButton>

                <ActionSplitButton label="Outline" fill="outline" @click="handleClick">
                  <template #popover-content>
                    <ion-list>
                      <ion-item button>{{ getTranslation({ key: 'actionSplitButton.examples.defaultOptions.option' }) }}</ion-item>
                    </ion-list>
                  </template>
                </ActionSplitButton>

                <ActionSplitButton label="Clear" fill="clear" @click="handleClick">
                  <template #popover-content>
                    <ion-list>
                      <ion-item button>{{ getTranslation({ key: 'actionSplitButton.examples.defaultOptions.option' }) }}</ion-item>
                    </ion-list>
                  </template>
                </ActionSplitButton>

                <CardCode
                  language="vue"
                  :prettier-format="true"
                  :code="snippetFill"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{
                    getTranslation({ key: "actionSplitButton.examples.disabled.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "actionSplitButton.examples.disabled.description",
                        })
                      }}
                    </ion-text>
                  </p>
                </section>

                <ActionSplitButton
                  :label="getTranslation({ key: 'actionSplitButton.examples.disabledLabel' })"
                  :disabled="true"
                  @click="handleClick"
                >
                  <template #popover-content>
                    <ion-list>
                      <ion-item button>{{ getTranslation({ key: 'actionSplitButton.examples.defaultOptions.option' }) }}</ion-item>
                    </ion-list>
                  </template>
                </ActionSplitButton>

                <CardCode
                  language="vue"
                  :prettier-format="true"
                  :code="snippetDisabled"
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
        component-name="ActionSplitButton"
        :props-doc="playgroundProps"
        :example-code="playgroundCode"
        hide-props-doc
      >
        <template #controls>
          <ion-grid>
            <ion-row>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'actionSplitButton.props.color.name' }) }}</ion-label>
                  <ion-select v-model="playgroundState.color" interface="popover">
                    <ion-select-option v-for="c in colors" :key="c" :value="c">{{ c }}</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'actionSplitButton.props.label.name' }) }}</ion-label>
                  <ion-input v-model="playgroundState.label" placeholder="Guardar" />
                </ion-item>
              </ion-col>
            </ion-row>
            <ion-row>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'actionSplitButton.props.fill.name' }) }}</ion-label>
                  <ion-select v-model="playgroundState.fill" interface="popover">
                    <ion-select-option value="solid">Solid</ion-select-option>
                    <ion-select-option value="outline">Outline</ion-select-option>
                    <ion-select-option value="clear">Clear</ion-select-option>
                    <ion-select-option value="default">Default</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="6">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'actionSplitButton.props.fillSecondary.name' }) }}</ion-label>
                  <ion-select v-model="playgroundState.fillSecondary" interface="popover">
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
                  <ion-label position="stacked">{{ getTranslation({ key: 'actionSplitButton.props.mode.name' }) }}</ion-label>
                  <ion-select v-model="playgroundState.mode" interface="popover">
                    <ion-select-option value="md">MD (Material)</ion-select-option>
                    <ion-select-option value="ios">iOS</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="4">
                <ion-item>
                  <ion-label position="stacked">{{ getTranslation({ key: 'actionSplitButton.props.size.name' }) }}</ion-label>
                  <ion-select v-model="playgroundState.size" interface="popover">
                    <ion-select-option value="default">Default</ion-select-option>
                    <ion-select-option value="large">Large</ion-select-option>
                    <ion-select-option value="small">Small</ion-select-option>
                  </ion-select>
                </ion-item>
              </ion-col>
              <ion-col size="12" size-md="4">
                <ion-item>
                  <ion-toggle v-model="playgroundState.disabled" checked-color="danger">
                    <ion-label>{{ getTranslation({ key: 'actionSplitButton.props.disabled.name' }) }}</ion-label>
                  </ion-toggle>
                </ion-item>
              </ion-col>
            </ion-row>
          </ion-grid>
        </template>

        <template #preview>
          <ActionSplitButton
            :label="playgroundState.label"
            :color="playgroundState.color"
            :fill="playgroundState.fill"
            :fill-secondary="playgroundState.fillSecondary"
            :mode="playgroundState.mode"
            :size="playgroundState.size"
            :disabled="playgroundState.disabled"
            @click="handlePlaygroundClick"
          >
            <template #popover-content>
              <ion-list>
                <ion-item button>Guardar como...</ion-item>
                <ion-item button>Exportar</ion-item>
              </ion-list>
            </template>
          </ActionSplitButton>
        </template>
      </ComponentPlayground>
    </template>
  </ComponentDocs>
</template>

<script setup lang="ts">
import { logoVue } from "ionicons/icons";
import { computed, reactive } from "vue";
import {
  IonRow,
  IonCol,
  IonText,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonList,
  IonItem,
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonGrid,
  IonLabel,
  IonInput,
} from "@ionic/vue";
import { ActionSplitButton, CardCode } from "@dowar/ionic-extra-vue";
import ComponentDocs from "./ComponentDocs.vue";
import ComponentPlayground from "./ComponentPlayground.vue";
import snippetDefault from "./snippets/action-split-button-default.vue?raw"
import snippetColor from "./snippets/action-split-button-color.vue?raw"
import snippetFill from "./snippets/action-split-button-fill.vue?raw"
import snippetDisabled from "./snippets/action-split-button-disabled.vue?raw"

import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();

// playground state
const playgroundState = reactive({
  color: 'primary' as const,
  label: 'Guardar',
  fill: 'solid' as const,
  fillSecondary: 'clear' as const,
  mode: 'md' as const,
  size: 'default' as const,
  disabled: false,
});
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark'];
const playgroundCode = `<template>
  <ActionSplitButton
    label="Guardar"
    color="primary"
    fill="solid"
    @click="handleClick"
  >
    <template #popover-content>
      <ion-list>
        <ion-item button>Guardar como...</ion-item>
        <ion-item button>Exportar</ion-item>
      </ion-list>
    </template>
  </ActionSplitButton>
</template>

<script setup lang="ts">
import { ActionSplitButton } from '@dowar/ionic-extra-vue'

function handleClick() {
  console.log('clicked')
}
<\/script>`;
const playgroundProps = computed(() => [
  {
    name: getTranslation({ key: "actionSplitButton.props.label.name" }),
    description: getTranslation({ key: "actionSplitButton.props.label.description" }),
    type: "string",
    default: "''",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.color.name" }),
    description: getTranslation({ key: "actionSplitButton.props.color.description" }),
    type: "IonicColor",
    default: "'primary'",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.fill.name" }),
    description: getTranslation({ key: "actionSplitButton.props.fill.description" }),
    type: "'clear' | 'default' | 'outline' | 'solid' | undefined",
    default: "'solid'",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.fillSecondary.name" }),
    description: getTranslation({ key: "actionSplitButton.props.fillSecondary.description" }),
    type: "'clear' | 'default' | 'outline' | 'solid' | undefined",
    default: "'clear'",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.mode.name" }),
    description: getTranslation({ key: "actionSplitButton.props.mode.description" }),
    type: "'ios' | 'md'",
    default: "'md'",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.size.name" }),
    description: getTranslation({ key: "actionSplitButton.props.size.description" }),
    type: "'default' | 'large' | 'small'",
    default: "'default'",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.disabled.name" }),
    description: getTranslation({ key: "actionSplitButton.props.disabled.description" }),
    type: "boolean",
    default: "false",
  },
]);

const props = computed(() => [
  {
    name: getTranslation({ key: "actionSplitButton.props.label.name" }),
    description: getTranslation({
      key: "actionSplitButton.props.label.description",
    }),
    attribute: "label",
    type: "string",
    default: "''",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.color.name" }),
    description: getTranslation({
      key: "actionSplitButton.props.color.description",
    }),
    attribute: "color",
    type: '"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined',
    default: "primary",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.disabled.name" }),
    description: getTranslation({
      key: "actionSplitButton.props.disabled.description",
    }),
    attribute: "disabled",
    type: "boolean",
    default: "false",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.size.name" }),
    description: getTranslation({
      key: "actionSplitButton.props.size.description",
    }),
    attribute: "size",
    type: '"default" ｜ "large" ｜ "small"',
    default: "default",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.mode.name" }),
    description: getTranslation({ key: "actionSplitButton.props.mode.description" }),
    attribute: "mode",
    type: '"ios" ｜ "md"',
    default: "md",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.fill.name" }),
    description: getTranslation({
      key: "actionSplitButton.props.fill.description",
    }),
    attribute: "fill",
    type: '"clear" ｜ "default" ｜ "outline" ｜ "solid" ｜ undefined',
    default: "solid",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.fillSecondary.name" }),
    description: getTranslation({
      key: "actionSplitButton.props.fillSecondary.description",
    }),
    attribute: "fill-secondary",
    type: '"clear" ｜ "default" ｜ "outline" ｜ "solid" ｜ undefined',
    default: "clear",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.icon.name" }),
    description: getTranslation({
      key: "actionSplitButton.props.icon.description",
    }),
    attribute: "icon",
    type: "string ｜ undefined",
    default: "undefined",
  },
  {
    name: getTranslation({ key: "actionSplitButton.props.iconSecondary.name" }),
    description: getTranslation({
      key: "actionSplitButton.props.iconSecondary.description",
    }),
    attribute: "icon-secondary",
    type: "string ｜ undefined",
    default: "chevron-down-outline",
  },
]);

const anatomy = computed(() => [
  {
    attribute: "default",
    description: getTranslation({
      key: "actionSplitButton.anatomy.defaultSlot.description",
    }),
    name: getTranslation({ key: "actionSplitButton.anatomy.defaultSlot.name" }),
  },
  {
    attribute: "icon-start",
    description: getTranslation({
      key: "actionSplitButton.anatomy.iconStart.description",
    }),
    name: getTranslation({ key: "actionSplitButton.anatomy.iconStart.name" }),
  },
  {
    attribute: "icon-end",
    description: getTranslation({
      key: "actionSplitButton.anatomy.iconEnd.description",
    }),
    name: getTranslation({ key: "actionSplitButton.anatomy.iconEnd.name" }),
  },
  {
    attribute: "popover-content",
    description: getTranslation({
      key: "actionSplitButton.anatomy.popoverContent.description",
    }),
    name: getTranslation({ key: "actionSplitButton.anatomy.popoverContent.name" }),
  },
]);

function handleClick() {
  console.log("clicked")
}

function handlePlaygroundClick() {
  console.log("playground clicked")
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
</style>

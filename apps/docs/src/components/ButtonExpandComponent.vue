<template>
  <ComponentDocs :anatomy :props>
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>{{
                getTranslation({ key: "buttonExpand.introduction.title" })
              }}</b>
              {{
                getTranslation({ key: "buttonExpand.introduction.description" })
              }}
              expandirse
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
              {{ getTranslation({ key: "buttonExpand.examples.usage" }) }}
            </h2>
          </ion-col>
        </ion-row>

        <!-- basic -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "buttonExpand.examples.default" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <LoadButton
                  :status="statusButtonBasic"
                  @click="toggleButton({ name: 'basic' })"
                >
                  <template #icon-start>
                    <ion-icon :icon="refreshOutline"></ion-icon>
                  </template>

                  <template #message>Hola mundo</template>
                </LoadButton>

                <!-- code -->
                <CardCode
                  color="primary"
                  language="vue"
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

        <!-- color -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{
                    getTranslation({ key: "buttonExpand.examples.color.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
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

                  <template #message>Hola mundo</template>
                </LoadButton>

                <LoadButton
                  color="success"
                  :status="statusButtonColor.example2"
                  @click="toggleButtonColor({ name: 'example2' })"
                >
                  <template #icon-start>
                    <ion-icon :icon="refreshOutline"></ion-icon>
                  </template>

                  <template #message>Hola mundo</template>
                </LoadButton>

                <LoadButton
                  color="danger"
                  :status="statusButtonColor.example3"
                  @click="toggleButtonColor({ name: 'example3' })"
                >
                  <template #icon-start>
                    <ion-icon :icon="refreshOutline"></ion-icon>
                  </template>

                  <template #message>Hola mundo</template>
                </LoadButton>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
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

        <!-- mode -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{
                    getTranslation({ key: "buttonExpand.examples.mode.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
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

                  <template #message>Hola mundo</template>
                </LoadButton>

                <LoadButton
                  :mode="'ios'"
                  :status="statusButtonMode.example2"
                  @click="toggleButtonMode({ name: 'example2' })"
                >
                  <template #icon-start>
                    <ion-icon :icon="refreshOutline"></ion-icon>
                  </template>

                  <template #message>Hola mundo</template>
                </LoadButton>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetMode"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- disabled -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{
                    getTranslation({
                      key: "buttonExpand.examples.disabled.title",
                    })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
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

                  <template #message>Hola mundo</template>
                </LoadButton>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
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

        <!-- fill -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{
                    getTranslation({ key: "buttonExpand.examples.fill.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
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

                  <template #message>Hola mundo</template>
                </LoadButton>

                <LoadButton
                  :fill="'clear'"
                  :status="statusButtonFill.example2"
                  @click="toggleButtonFill({ name: 'example2' })"
                >
                  <template #icon-start>
                    <ion-icon :icon="refreshOutline"></ion-icon>
                  </template>

                  <template #message>Hola mundo</template>
                </LoadButton>

                <LoadButton
                  :fill="'outline'"
                  :status="statusButtonFill.example3"
                  @click="toggleButtonFill({ name: 'example3' })"
                >
                  <template #icon-start>
                    <ion-icon :icon="refreshOutline"></ion-icon>
                  </template>

                  <template #message>Hola mundo</template>
                </LoadButton>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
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
      </section>
    </template>
  </ComponentDocs>
</template>

<script setup lang="ts">
import { logoVue, refreshOutline } from "ionicons/icons";
import { computed, reactive, ref } from "vue";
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
import { LoadButton, CardCode } from "ionic-extra-components";
import ComponentDocs from "./ComponentDocs.vue";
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
</style>

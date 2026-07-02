<template>
  <ComponentDocs :props="props" :anatomy="anatomy">
    <!-- Introduction -->
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>{{
                getTranslation({ key: "cardCode.introduction.title" })
              }}</b>
              {{ getTranslation({ key: "cardCode.introduction.description" }) }}
            </ion-text>
          </p>
        </ion-col>
      </ion-row>
    </template>

    <template #examples>
      <section>
        <!-- Usage -->
        <ion-row>
          <ion-col>
            <h2>{{ getTranslation({ key: "cardCode.examples.usage" }) }}</h2>
          </ion-col>
        </ion-row>

        <!-- Default -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "cardCode.examples.default" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <CardCode language="html" :code='`<b>Hola mundo</b>`'>
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>
                </CardCode>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetDefault">
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Border -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{
                    getTranslation({ key: "cardCode.examples.border.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    {{
                      getTranslation({
                        key: "cardCode.examples.border.description",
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
                        key: "cardCode.examples.border.documentation",
                      })
                    }}
                  </p>
                </a>

                <CardCode language="html" color="primary" :border="true" :code='`<b>Hola mundo</b>`'>
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>
                </CardCode>

                <CardCode language="html" color="success" :border="true" :code='`<b>Hola mundo</b>`'>
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>
                </CardCode>

                <CardCode language="html" color="danger" :border="true" :code='`<b>Hola mundo</b>`'>
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>
                </CardCode>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetBorder">
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Code -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "cardCode.examples.code.title" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    {{
                      getTranslation({
                        key: "cardCode.examples.code.description",
                      })
                    }}
                  </ion-text>
                </p>
                <CardAlert color="success" border :shadow="false">
                  <template #icon>
                    <ion-icon :icon="informationOutline"></ion-icon>
                  </template>
                  <template #title>
                    {{
                      getTranslation({
                        key: "cardCode.examples.code.note.title",
                      })
                    }}
                  </template>
                  <template #content>
                    <p>
                      -
                      {{
                        getTranslation({
                          key: "cardCode.examples.code.note.content[0]",
                        })
                      }}
                    </p>
                    <p>
                      -
                      {{
                        getTranslation({
                          key: "cardCode.examples.code.note.content[1]",
                        })
                      }}
                    </p>
                  </template>
                </CardAlert>

                <CardCode language="html" code="<b>Hola mundo</b>">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>
                </CardCode>

                <CardCode :code='`<b>Hola mundo</b>`'>
                </CardCode>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                                    :code="snippetCodeProp">
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Shadow -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{
                    getTranslation({ key: "cardCode.examples.shadow.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    {{
                      getTranslation({
                        key: "cardCode.examples.shadow.description",
                      })
                    }}
                  </ion-text>
                </p>

                <CardCode language="html" :shadow="true" :code='`<b>Hola mundo</b>`'>
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>
                </CardCode>

                <CardCode language="html" :shadow="false" :code='`<b>Hola mundo</b>`'>
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>
                </CardCode>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                  :code="snippetShadow">
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- How to pass code -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "cardCode.examples.codePassMethods.title" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{ getTranslation({ key: "cardCode.examples.codePassMethods.description" }) }}
                    </ion-text>
                  </p>
                </section>

                <!-- Inline -->
                <ion-card-header>
                  <ion-card-title>
                    {{ getTranslation({ key: "cardCode.examples.codePassMethods.inline.title" }) }}
                  </ion-card-title>
                </ion-card-header>
                <p>
                  <ion-text>
                    {{ getTranslation({ key: "cardCode.examples.codePassMethods.inline.description" }) }}
                  </ion-text>
                </p>

                <CardCode language="html" :code="codeInlineExample">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"></ion-icon>
                  </template>
                </CardCode>

                <!-- Const -->
                <ion-card-header>
                  <ion-card-title>
                    {{ getTranslation({ key: "cardCode.examples.codePassMethods.const.title" }) }}
                  </ion-card-title>
                </ion-card-header>
                <p>
                  <ion-text>
                    {{ getTranslation({ key: "cardCode.examples.codePassMethods.const.description" }) }}
                  </ion-text>
                </p>

                <CardCode language="vue" :code="codeConstExample">
                  <template #icon>
                    <ion-icon :icon="logoVue"></ion-icon>
                  </template>
                </CardCode>

                <!-- ?raw import -->
                <ion-card-header>
                  <ion-card-title>
                    {{ getTranslation({ key: "cardCode.examples.codePassMethods.raw.title" }) }}
                  </ion-card-title>
                </ion-card-header>
                <p>
                  <ion-text>
                    {{ getTranslation({ key: "cardCode.examples.codePassMethods.raw.description" }) }}
                  </ion-text>
                </p>

                <CardCode language="vue" :code="codeRawExample">
                  <template #icon>
                    <ion-icon :icon="logoVue"></ion-icon>
                  </template>
                </CardCode>

                <!-- Computed -->
                <ion-card-header>
                  <ion-card-title>
                    {{ getTranslation({ key: "cardCode.examples.codePassMethods.computed.title" }) }}
                  </ion-card-title>
                </ion-card-header>
                <p>
                  <ion-text>
                    {{ getTranslation({ key: "cardCode.examples.codePassMethods.computed.description" }) }}
                  </ion-text>
                </p>

                <CardCode language="vue" :code="codeComputedExample">
                  <template #icon>
                    <ion-icon :icon="logoVue"></ion-icon>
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
import { informationOutline, logoHtml5, logoVue } from "ionicons/icons";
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
// Eliminamos el uso de t desde useI18n ya que ahora usamos getTranslation
// import { useI18n } from "vue-i18n";

// components
import { CardCode, CardAlert } from "ionic-extra-components";
import ComponentDocs from "./ComponentDocs.vue";
import { computed } from "vue";
import snippetDefault from "./snippets/card-code-default.vue?raw";
import snippetBorder from "./snippets/card-code-border.vue?raw";
import snippetCodeProp from "./snippets/card-code-code-prop.vue?raw";
import snippetShadow from "./snippets/card-code-shadow.vue?raw";
// end components

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

// vars
// const { t } = useI18n();
const codeInlineExample = '<CardCode :code="`Hola mundo`" language="text" />'
const codeConstExample = `<script setup lang="ts">
const saludo = "Hola mundo"
<\/script>

<template>
  <CardCode :code="saludo" language="text" />
</template>`
const codeRawExample = `<script setup lang="ts">
import snippet from "./snippets/mi-snippet.vue?raw"
<\/script>

<template>
  <CardCode :code="snippet" language="vue" />
</template>`
const codeComputedExample = `<script setup lang="ts">
import { ref, computed } from "vue"

const count = ref(0)

const code = computed(() => {
  return '<div>' + count.value + '</div>'
})
<\/script>

<template>
  <CardCode :code="code" language="html" />
</template>`
// end vars

// life
const props = computed(() => [
  {
    name: getTranslation({ key: "cardCode.props.border.name" }),
    description: getTranslation({ key: "cardCode.props.border.description" }),
    attribute: getTranslation({ key: "cardCode.props.border.attribute" }),
    type: getTranslation({ key: "cardCode.props.border.type" }),
    default: getTranslation({ key: "cardCode.props.border.default" }),
  },
  {
    name: getTranslation({ key: "cardCode.props.code.name" }),
    description: getTranslation({ key: "cardCode.props.code.description" }),
    attribute: getTranslation({ key: "cardCode.props.code.attribute" }),
    type: getTranslation({ key: "cardCode.props.code.type" }),
    default: getTranslation({ key: "cardCode.props.code.default" }),
  },
  {
    name: getTranslation({ key: "cardCode.props.color.name" }),
    description: getTranslation({ key: "cardCode.props.color.description" }),
    attribute: getTranslation({ key: "cardCode.props.color.attribute" }),
    type: getTranslation({ key: "cardCode.props.color.type" }),
    default: getTranslation({ key: "cardCode.props.color.default" }),
  },
  {
    name: getTranslation({ key: "cardCode.props.language.name" }),
    description: getTranslation({ key: "cardCode.props.language.description" }),
    attribute: getTranslation({ key: "cardCode.props.language.attribute" }),
    type: getTranslation({ key: "cardCode.props.language.type" }),
    default: getTranslation({ key: "cardCode.props.language.default" }),
  },
  {
    name: getTranslation({ key: "cardCode.props.prettierFormat.name" }),
    description: getTranslation({
      key: "cardCode.props.prettierFormat.description",
    }),
    attribute: getTranslation({
      key: "cardCode.props.prettierFormat.attribute",
    }),
    type: getTranslation({ key: "cardCode.props.prettierFormat.type" }),
    default: getTranslation({ key: "cardCode.props.prettierFormat.default" }),
  },
  {
    name: getTranslation({ key: "cardCode.props.shadow.name" }),
    description: getTranslation({ key: "cardCode.props.shadow.description" }),
    attribute: getTranslation({ key: "cardCode.props.shadow.attribute" }),
    type: getTranslation({ key: "cardCode.props.shadow.type" }),
    default: getTranslation({ key: "cardCode.props.shadow.default" }),
  },
]);

const anatomy = computed(() => [
  {
    name: getTranslation({ key: "cardCode.anatomy.icon.name" }),
    description: getTranslation({ key: "cardCode.anatomy.icon.description" }),
    attribute: getTranslation({ key: "cardCode.anatomy.icon.attribute" }),
  },
  {
    name: getTranslation({ key: "cardCode.anatomy.code.name" }),
    description: getTranslation({ key: "cardCode.anatomy.code.description" }),
    attribute: getTranslation({ key: "cardCode.anatomy.code.attribute" }),
  },
]);

function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
// end life
</script>

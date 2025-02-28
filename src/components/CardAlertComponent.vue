<template>
  <ComponentDocs :anatomy="anatomy" :props="props">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>{{
                getTranslation({ key: "cardAlert.introduction.title" })
              }}</b>
              {{
                getTranslation({ key: "cardAlert.introduction.description" })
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
            <h2>{{ getTranslation({ key: "cardAlert.examples.usage" }) }}</h2>
          </ion-col>
        </ion-row>

        <!-- basic -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>
                  {{ getTranslation({ key: "cardAlert.examples.default" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <CardAlert>
                  <template #icon>
                    <ion-icon :icon="closeOutline"></ion-icon>
                  </template>

                  <template #title>Hola </template>
                  <template #sub-title>Mundo</template>
                  <template #content>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquid quod autem, consequatur inventore quidem minus non
                    culpa nulla fugit quaerat ab, at qui, nesciunt ducimus
                    consectetur illo reiciendis incidunt totam.
                  </template>
                </CardAlert>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt;
                    &lt;CardAlert&gt; &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;closeOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #title&gt;Hola
                    &lt;/template&gt; &lt;template
                    #sub-title&gt;Mundo&lt;/template&gt; &lt;template
                    #content&gt; Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Aliquid quod autem, consequatur inventore
                    quidem minus non culpa nulla fugit quaerat ab, at qui,
                    nesciunt ducimus consectetur illo reiciendis incidunt totam.
                    &lt;/template&gt; &lt;/CardAlert&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { closeOutline } from
                    &quot;ionicons/icons&quot;; import { CardAlert } from
                    &quot;ionic-extra-components&quot;; &lt;/script&gt;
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
                <ion-card-title>
                  {{
                    getTranslation({ key: "cardAlert.examples.border.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "cardAlert.examples.border.description",
                        })
                      }}
                    </ion-text>
                  </p>

                  <a
                    :href="
                      getTranslation({
                        key: 'cardAlert.examples.border.documentation',
                      })
                    "
                    target="_blank"
                  >
                    <p>
                      {{
                        getTranslation({
                          key: "cardAlert.examples.border.documentation",
                        })
                      }}
                    </p>
                  </a>
                </section>

                <CardAlert :border="true" color="primary">
                  <template #icon>
                    <ion-icon :icon="informationOutline"></ion-icon>
                  </template>

                  <template #title>Hola </template>
                  <template #sub-title>Mundo</template>
                  <template #content>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquid quod autem, consequatur inventore quidem minus non
                    culpa nulla fugit quaerat ab, at qui, nesciunt ducimus
                    consectetur illo reiciendis incidunt totam.
                  </template>
                </CardAlert>

                <CardAlert :border="true" color="success">
                  <template #icon>
                    <ion-icon :icon="checkmarkOutline"></ion-icon>
                  </template>

                  <template #title>Hola </template>
                  <template #sub-title>Mundo</template>
                  <template #content>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquid quod autem, consequatur inventore quidem minus non
                    culpa nulla fugit quaerat ab, at qui, nesciunt ducimus
                    consectetur illo reiciendis incidunt totam.
                  </template>
                </CardAlert>

                <CardAlert :border="true" color="danger">
                  <template #icon>
                    <ion-icon :icon="alertOutline"></ion-icon>
                  </template>

                  <template #title>Hola </template>
                  <template #sub-title>Mundo</template>
                  <template #content>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquid quod autem, consequatur inventore quidem minus non
                    culpa nulla fugit quaerat ab, at qui, nesciunt ducimus
                    consectetur illo reiciendis incidunt totam.
                  </template>
                </CardAlert>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;CardAlert
                    :border=&quot;true&quot; color=&quot;primary&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;informationOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #title&gt;Hola
                    &lt;/template&gt; &lt;template
                    #sub-title&gt;Mundo&lt;/template&gt; &lt;template
                    #content&gt; Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Aliquid quod autem, consequatur inventore
                    quidem minus non culpa nulla fugit quaerat ab, at qui,
                    nesciunt ducimus consectetur illo reiciendis incidunt totam.
                    &lt;/template&gt; &lt;/CardAlert&gt; &lt;CardAlert
                    :border=&quot;true&quot; color=&quot;success&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;checkmarkOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #title&gt;Hola
                    &lt;/template&gt; &lt;template
                    #sub-title&gt;Mundo&lt;/template&gt; &lt;template
                    #content&gt; Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Aliquid quod autem, consequatur inventore
                    quidem minus non culpa nulla fugit quaerat ab, at qui,
                    nesciunt ducimus consectetur illo reiciendis incidunt totam.
                    &lt;/template&gt; &lt;/CardAlert&gt; &lt;CardAlert
                    :border=&quot;true&quot; color=&quot;danger&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;alertOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #title&gt;Hola
                    &lt;/template&gt; &lt;template
                    #sub-title&gt;Mundo&lt;/template&gt; &lt;template
                    #content&gt; Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Aliquid quod autem, consequatur inventore
                    quidem minus non culpa nulla fugit quaerat ab, at qui,
                    nesciunt ducimus consectetur illo reiciendis incidunt totam.
                    &lt;/template&gt; &lt;/CardAlert&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { alertOutline,
                    checkmarkOutline, informationOutline, } from
                    &quot;ionicons/icons&quot;; import { CardAlert } from
                    &quot;ionic-extra-components&quot;; &lt;/script&gt;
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
                    getTranslation({ key: "cardAlert.examples.color.title" })
                  }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "cardAlert.examples.color.description",
                        })
                      }}
                    </ion-text>
                  </p>

                  <a
                    :href="
                      getTranslation({
                        key: 'cardAlert.examples.color.documentation',
                      })
                    "
                    target="_blank"
                  >
                    <p>
                      {{
                        getTranslation({
                          key: "cardAlert.examples.color.documentation",
                        })
                      }}
                    </p>
                  </a>
                </section>

                <CardAlert :background="true" color="primary">
                  <template #icon>
                    <ion-icon :icon="informationOutline"></ion-icon>
                  </template>

                  <template #title>Hola </template>
                  <template #sub-title>Mundo</template>
                  <template #content>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquid quod autem, consequatur inventore quidem minus non
                    culpa nulla fugit quaerat ab, at qui, nesciunt ducimus
                    consectetur illo reiciendis incidunt totam.
                  </template>
                </CardAlert>

                <CardAlert :background="true" color="success">
                  <template #icon>
                    <ion-icon :icon="checkmarkOutline"></ion-icon>
                  </template>

                  <template #title>Hola </template>
                  <template #sub-title>Mundo</template>
                  <template #content>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquid quod autem, consequatur inventore quidem minus non
                    culpa nulla fugit quaerat ab, at qui, nesciunt ducimus
                    consectetur illo reiciendis incidunt totam.
                  </template>
                </CardAlert>

                <CardAlert :background="true" color="danger">
                  <template #icon>
                    <ion-icon :icon="alertOutline"></ion-icon>
                  </template>

                  <template #title>Hola </template>
                  <template #sub-title>Mundo</template>
                  <template #content>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquid quod autem, consequatur inventore quidem minus non
                    culpa nulla fugit quaerat ab, at qui, nesciunt ducimus
                    consectetur illo reiciendis incidunt totam.
                  </template>
                </CardAlert>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;CardAlert
                    :background=&quot;true&quot; color=&quot;primary&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;informationOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #title&gt;Hola
                    &lt;/template&gt; &lt;template
                    #sub-title&gt;Mundo&lt;/template&gt; &lt;template
                    #content&gt; Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Aliquid quod autem, consequatur inventore
                    quidem minus non culpa nulla fugit quaerat ab, at qui,
                    nesciunt ducimus consectetur illo reiciendis incidunt totam.
                    &lt;/template&gt; &lt;/CardAlert&gt; &lt;CardAlert
                    :background=&quot;true&quot; color=&quot;success&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;checkmarkOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #title&gt;Hola
                    &lt;/template&gt; &lt;template
                    #sub-title&gt;Mundo&lt;/template&gt; &lt;template
                    #content&gt; Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Aliquid quod autem, consequatur inventore
                    quidem minus non culpa nulla fugit quaerat ab, at qui,
                    nesciunt ducimus consectetur illo reiciendis incidunt totam.
                    &lt;/template&gt; &lt;/CardAlert&gt; &lt;CardAlert
                    :background=&quot;true&quot; color=&quot;danger&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;alertOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #title&gt;Hola
                    &lt;/template&gt; &lt;template
                    #sub-title&gt;Mundo&lt;/template&gt; &lt;template
                    #content&gt; Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Aliquid quod autem, consequatur inventore
                    quidem minus non culpa nulla fugit quaerat ab, at qui,
                    nesciunt ducimus consectetur illo reiciendis incidunt totam.
                    &lt;/template&gt; &lt;/CardAlert&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { alertOutline,
                    checkmarkOutline, informationOutline, } from
                    &quot;ionicons/icons&quot;; import { CardAlert } from
                    &quot;ionic-extra-components&quot;; &lt;/script&gt;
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
                  {{ getTranslation({ key: "cardAlert.examples.mode.title" }) }}
                </ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      {{
                        getTranslation({
                          key: "cardAlert.examples.mode.description",
                        })
                      }}
                    </ion-text>
                  </p>
                </section>

                <CardAlert>
                  <template #icon>
                    <ion-icon :icon="alertOutline"></ion-icon>
                  </template>

                  <template #title>Hola </template>
                  <template #sub-title>Mundo</template>
                  <template #content>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquid quod autem, consequatur inventore quidem minus non
                    culpa nulla fugit quaerat ab, at qui, nesciunt ducimus
                    consectetur illo reiciendis incidunt totam.
                  </template>
                </CardAlert>

                <CardAlert mode="ios">
                  <template #icon>
                    <ion-icon :icon="alertOutline"></ion-icon>
                  </template>

                  <template #title>Hola </template>
                  <template #sub-title>Mundo</template>
                  <template #content>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Aliquid quod autem, consequatur inventore quidem minus non
                    culpa nulla fugit quaerat ab, at qui, nesciunt ducimus
                    consectetur illo reiciendis incidunt totam.
                  </template>
                </CardAlert>

                <!-- code -->
                <CardCode
                  language="vue"
                  color="primary"
                  :border="true"
                  :shadow="false"
                  :prettier-format="true"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt;
                    &lt;CardAlert&gt; &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;alertOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #title&gt;Hola
                    &lt;/template&gt; &lt;template
                    #sub-title&gt;Mundo&lt;/template&gt; &lt;template
                    #content&gt; Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Aliquid quod autem, consequatur inventore
                    quidem minus non culpa nulla fugit quaerat ab, at qui,
                    nesciunt ducimus consectetur illo reiciendis incidunt totam.
                    &lt;/template&gt; &lt;/CardAlert&gt; &lt;CardAlert
                    mode=&quot;ios&quot;&gt; &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;alertOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #title&gt;Hola
                    &lt;/template&gt; &lt;template
                    #sub-title&gt;Mundo&lt;/template&gt; &lt;template
                    #content&gt; Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Aliquid quod autem, consequatur inventore
                    quidem minus non culpa nulla fugit quaerat ab, at qui,
                    nesciunt ducimus consectetur illo reiciendis incidunt totam.
                    &lt;/template&gt; &lt;/CardAlert&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { alertOutline } from
                    &quot;ionicons/icons&quot;; import { CardAlert } from
                    &quot;ionic-extra-components&quot;; &lt;/script&gt;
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
import {
  alertOutline,
  checkmarkOutline,
  closeOutline,
  informationOutline,
  logoVue,
} from "ionicons/icons";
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
// Eliminamos el uso de useI18n ya que se usará getTranslation

// components
import { CardAlert, CardCode } from "ionic-extra-components";
// import CardAlert from "./PruebaComponent.vue";
import ComponentDocs from "./ComponentDocs.vue";
import { computed } from "vue";
// end components

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

// vars
// Eliminamos t = useI18n()
// end vars

// life
const props = computed(() => [
  {
    name: getTranslation({ key: "cardAlert.props.border.name" }),
    description: getTranslation({ key: "cardAlert.props.border.description" }),
    attribute: "border",
    type: "boolean",
    default: "false",
  },
  {
    name: getTranslation({ key: "cardAlert.props.color.name" }),
    description: getTranslation({ key: "cardAlert.props.color.description" }),
    attribute: "color",
    type: '"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined',
    default: "primary",
  },
  {
    name: getTranslation({ key: "cardAlert.props.content.name" }),
    description: getTranslation({ key: "cardAlert.props.content.description" }),
    attribute: "content",
    type: "string",
    default: "",
  },
  {
    name: getTranslation({ key: "cardAlert.props.icon.name" }),
    description: getTranslation({ key: "cardAlert.props.icon.description" }),
    attribute: "icon",
    type: "string",
    default: "",
  },
  {
    name: getTranslation({ key: "cardAlert.props.mode.name" }),
    description: getTranslation({ key: "cardAlert.props.mode.description" }),
    attribute: "mode",
    type: '"ios" ｜ "md"',
    default: "md",
  },
  {
    name: getTranslation({ key: "cardAlert.props.title.name" }),
    description: getTranslation({ key: "cardAlert.props.title.description" }),
    attribute: "title",
    type: "string",
    default: "",
  },
  {
    name: getTranslation({ key: "cardAlert.props.subtitle.name" }),
    description: getTranslation({
      key: "cardAlert.props.subtitle.description",
    }),
    attribute: "subtitle", // Note: Fixed attribute name from "title" to "subtitle"
    type: "string",
    default: "",
  },
]);

const anatomy = computed(() => [
  {
    attribute: "icon",
    description: getTranslation({ key: "cardAlert.anatomy.icon.description" }),
    name: getTranslation({ key: "cardAlert.anatomy.icon.name" }),
  },
  {
    attribute: "title",
    description: getTranslation({ key: "cardAlert.anatomy.title.description" }),
    name: getTranslation({ key: "cardAlert.anatomy.title.name" }),
  },
  {
    attribute: "content",
    description: getTranslation({
      key: "cardAlert.anatomy.content.description",
    }),
    name: getTranslation({ key: "cardAlert.anatomy.content.name" }),
  },
]);

function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
// end life
</script>

<style scoped>
.sect-component-description {
  margin-bottom: 16px;
}
</style>

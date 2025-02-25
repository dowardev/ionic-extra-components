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
                <CardCode language="html">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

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
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;CardCode
                    language=&quot;html&quot; color=&quot;primary&quot;
                    :border=&quot;true&quot; :shadow=&quot;false&quot;
                    :prettier-format=&quot;true&quot; &gt; &lt;template
                    #icon&gt; &lt;ion-icon :icon=&quot;logoHtml5&quot;&gt;
                    &lt;/ion-icon&gt; &lt;/template&gt; &lt;template #code&gt;
                    Hola mundo &lt;/template&gt; &lt;/CardCode&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { CardCode } from
                    &quot;ionic-extra-components&quot;; import { logoHtml5 }
                    from &quot;ionicons/icons&quot;; &lt;/script&gt;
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

                <CardCode language="html" color="primary" :border="true">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

                <CardCode language="html" color="success" :border="true">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

                <CardCode language="html" color="danger" :border="true">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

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
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;CardCode
                    language=&quot;html&quot; color=&quot;primary&quot;
                    border=&quot;true&quot;&gt; &lt;template #icon&gt;
                    &lt;ion-icon :icon=&quot;logoHtml5&quot;&gt;
                    &lt;/ion-icon&gt; &lt;/template&gt; &lt;template #code&gt;
                    &lt;b&gt;Hola mundo&lt;/b&gt; &lt;/template&gt;
                    &lt;/CardCode&gt; &lt;CardCode language=&quot;html&quot;
                    color=&quot;success&quot; border=&quot;true&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;logoHtml5&quot;&gt; &lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #code&gt; &lt;b&gt;Hola
                    mundo&lt;/b&gt; &lt;/template&gt; &lt;/CardCode&gt;
                    &lt;CardCode language=&quot;html&quot;
                    color=&quot;danger&quot; border=&quot;true&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;logoHtml5&quot;&gt; &lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #code&gt; &lt;b&gt;Hola
                    mundo&lt;/b&gt; &lt;/template&gt; &lt;/CardCode&gt;
                    &lt;/div&gt; &lt;/ion-page&gt; &lt;/template&gt; &lt;script
                    setup lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { CardCode } from
                    &quot;ionic-extra-components&quot;; import { logoHtml5 }
                    from &quot;ionicons/icons&quot;; &lt;/script&gt;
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

                <CardCode>
                  <template #code>
                    <code>&lt;b&gt;Hola mundo&lt;/b&gt;</code>
                  </template>
                </CardCode>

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
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;CardCode
                    language=&quot;html&quot; code=&quot;&lt;b&gt;Hola
                    mundo&lt;/b&gt;&quot;&gt; &lt;template #icon&gt;
                    &lt;ion-icon :icon=&quot;logoHtml5&quot;&gt;
                    &lt;/ion-icon&gt; &lt;/template&gt; &lt;/CardCode&gt;
                    &lt;CardCode&gt; &lt;template #code&gt;
                    &lt;code&gt;&amp;lt;b&amp;gt;Hola
                    mundo&amp;lt;/b&amp;gt;&lt;/code&gt; &lt;/template&gt;
                    &lt;/CardCode&gt; &lt;/div&gt; &lt;/ion-page&gt;
                    &lt;/template&gt; &lt;script setup lang=&quot;ts&quot;&gt;
                    import { IonPage } from &quot;@ionic/vue&quot;; import {
                    CardCode } from &quot;ionic-extra-components&quot;; import {
                    logoHtml5 } from &quot;ionicons/icons&quot;; &lt;/script&gt;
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

                <CardCode language="html" :shadow="true">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

                <CardCode language="html" :shadow="false">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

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
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;CardCode
                    language=&quot;html&quot; :shadow=&quot;true&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;logoHtml5&quot;&gt; &lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #code&gt; &lt;b&gt;Hola
                    mundo&lt;/b&gt; &lt;/template&gt; &lt;/CardCode&gt;
                    &lt;CardCode language=&quot;html&quot;
                    :shadow=&quot;false&quot;&gt; &lt;template #icon&gt;
                    &lt;ion-icon :icon=&quot;logoHtml5&quot;&gt;
                    &lt;/ion-icon&gt; &lt;/template&gt; &lt;template #code&gt;
                    &lt;b&gt;Hola mundo&lt;/b&gt; &lt;/template&gt;
                    &lt;/CardCode&gt; &lt;/div&gt; &lt;/ion-page&gt;
                    &lt;/template&gt; &lt;script setup lang=&quot;ts&quot;&gt;
                    import { IonPage } from &quot;@ionic/vue&quot;; import {
                    CardCode } from &quot;ionic-extra-components&quot;; import {
                    logoHtml5 } from &quot;ionicons/icons&quot;; &lt;/script&gt;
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
// end components

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

// vars
// const { t } = useI18n();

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

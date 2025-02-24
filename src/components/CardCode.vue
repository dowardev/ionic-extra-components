<template>
  <ComponentDocs :props="props" :anatomy="anatomy">
    <!-- Introduction -->
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>{{ t("cardCode.introduction.title") }}</b>
              {{ t("cardCode.introduction.description") }}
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
            <h2>{{ t("cardCode.examples.usage") }}</h2>
          </ion-col>
        </ion-row>

        <!-- Default -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>{{
                  t("cardCode.examples.default")
                }}</ion-card-title>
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
                <ion-card-title>{{
                  t("cardCode.examples.border.title")
                }}</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    {{ t("cardCode.examples.border.description") }}
                  </ion-text>
                </p>
                <a
                  href="https://ionicframework.com/docs/theming/colors"
                  target="_blank"
                >
                  <p>{{ t("cardCode.examples.border.documentation") }}</p>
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
                <ion-card-title>{{
                  t("cardCode.examples.code.title")
                }}</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    {{ t("cardCode.examples.code.description") }}
                  </ion-text>
                </p>
                <CardAlert color="success" border :shadow="false">
                  <template #icon>
                    <ion-icon :icon="informationOutline"></ion-icon>
                  </template>
                  <template #title>{{
                    t("cardCode.examples.code.note.title")
                  }}</template>
                  <template #content>
                    <p>- {{ t("cardCode.examples.code.note.content[0]") }}</p>
                    <p>- {{ t("cardCode.examples.code.note.content[1]") }}</p>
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
                <ion-card-title>{{
                  t("cardCode.examples.shadow.title")
                }}</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    {{ t("cardCode.examples.shadow.description") }}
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
import { useI18n } from "vue-i18n";

// components
import { CardCode, CardAlert } from "ionic-extra-components";
import ComponentDocs from "./ComponentDocs.vue";
import { computed } from "vue";
// end components

// vars
const { t } = useI18n();
// end vars

// life
const props = computed(() => [
  {
    name: t("cardCode.props.border.name"),
    description: t("cardCode.props.border.description"),
    attribute: t("cardCode.props.border.attribute"),
    type: t("cardCode.props.border.type"),
    default: t("cardCode.props.border.default"),
  },
  {
    name: t("cardCode.props.code.name"),
    description: t("cardCode.props.code.description"),
    attribute: t("cardCode.props.code.attribute"),
    type: t("cardCode.props.code.type"),
    default: t("cardCode.props.code.default"),
  },
  {
    name: t("cardCode.props.color.name"),
    description: t("cardCode.props.color.description"),
    attribute: t("cardCode.props.color.attribute"),
    type: t("cardCode.props.color.type"),
    default: t("cardCode.props.color.default"),
  },
  {
    name: t("cardCode.props.language.name"),
    description: t("cardCode.props.language.description"),
    attribute: t("cardCode.props.language.attribute"),
    type: t("cardCode.props.language.type"),
    default: t("cardCode.props.language.default"),
  },
  {
    name: t("cardCode.props.prettierFormat.name"),
    description: t("cardCode.props.prettierFormat.description"),
    attribute: t("cardCode.props.prettierFormat.attribute"),
    type: t("cardCode.props.prettierFormat.type"),
    default: t("cardCode.props.prettierFormat.default"),
  },
  {
    name: t("cardCode.props.shadow.name"),
    description: t("cardCode.props.shadow.description"),
    attribute: t("cardCode.props.shadow.attribute"),
    type: t("cardCode.props.shadow.type"),
    default: t("cardCode.props.shadow.default"),
  },
]);

const anatomy = computed(() => [
  {
    name: t("cardCode.anatomy.icon.name"),
    description: t("cardCode.anatomy.icon.description"),
    attribute: t("cardCode.anatomy.icon.attribute"),
  },
  {
    name: t("cardCode.anatomy.code.name"),
    description: t("cardCode.anatomy.code.description"),
    attribute: t("cardCode.anatomy.code.attribute"),
  },
]);
// end life
</script>

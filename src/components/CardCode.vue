<template>
  <ComponentDocs :anatomy :props-table="tables">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>CardCode</b> permite visualizar bloques de código con resaltado
              de sintaxis y formato optimizado mediante Prettier.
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
            <h2>Uso</h2>
          </ion-col>
        </ion-row>

        <!-- basic -->
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>Básico</ion-card-title>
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

        <!-- color -->
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>Color</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    Soporta los colores básicos de Ionic al igual que los
                    creados por el usuario usando la
                    <a
                      href="https://ionicframework.com/docs/theming/colors#new-color-creator"
                      target="_blank"
                      >herramienta
                    </a>
                    de Ionic.
                  </ion-text>
                </p>

                <CardCode language="html" color="primary">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

                <CardCode language="html" color="success">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

                <CardCode language="html" color="danger">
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
                    language=&quot;html&quot; color=&quot;primary&quot;&gt;
                    &lt;template #icon&gt; &lt;ion-icon
                    :icon=&quot;logoHtml5&quot;&gt; &lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #code&gt; &lt;b&gt;Hola
                    mundo&lt;/b&gt; &lt;/template&gt; &lt;/CardCode&gt;
                    &lt;CardCode language=&quot;html&quot;
                    color=&quot;success&quot;&gt; &lt;template #icon&gt;
                    &lt;ion-icon :icon=&quot;logoHtml5&quot;&gt;
                    &lt;/ion-icon&gt; &lt;/template&gt; &lt;template #code&gt;
                    &lt;b&gt;Hola mundo&lt;/b&gt; &lt;/template&gt;
                    &lt;/CardCode&gt; &lt;CardCode language=&quot;html&quot;
                    color=&quot;danger&quot;&gt; &lt;template #icon&gt;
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

        <!-- border -->
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>Borde</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    Soporta los colores básicos de Ionic al igual que los
                    creados por el usuario usando la
                    <a
                      href="https://ionicframework.com/docs/theming/colors#new-color-creator"
                      target="_blank"
                      >herramienta
                    </a>
                    de Ionic.
                  </ion-text>
                </p>

                <CardCode language="html" color="primary" border="true">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

                <CardCode language="html" color="success" border="true">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>

                  <template #code> &lt;b&gt;Hola mundo&lt;/b&gt; </template>
                </CardCode>

                <CardCode language="html" color="danger" border="true">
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

        <!-- shadow -->
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>Sombra</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    Soporta los colores básicos de Ionic al igual que los
                    creados por el usuario usando la
                    <a
                      href="https://ionicframework.com/docs/theming/colors#new-color-creator"
                      target="_blank"
                      >herramienta
                    </a>
                    de Ionic.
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

        <!-- Codigo -->
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>Código</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    El codigo que el componente mostrara puede ser adminsitrado
                    de dos formas: usando el slot o mediante la prop del
                    componente.
                  </ion-text>
                </p>

                <CardAlert color="success" border :shadow="false">
                  <template #icon>
                    <ion-icon :icon="informationOutline"></ion-icon>
                  </template>
                  <template #title>Nota</template>
                  <template #content>
                    Si optamos por usar el slot, el contenido debe ser escapado.
                    <a
                      href="https://developer.mozilla.org/en-US/docs/Glossary/Escape_character"
                      target="_blank"
                      >Mas información</a
                    >
                  </template>
                </CardAlert>

                <CardCode language="html" code="<b>Hola mundo</b>">
                  <template #icon>
                    <ion-icon :icon="logoHtml5"> </ion-icon>
                  </template>
                </CardCode>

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
                    language=&quot;html&quot; code=&quot;&lt;b&gt;Hola
                    mundo&lt;/b&gt;&quot;&gt; &lt;template #icon&gt;
                    &lt;ion-icon :icon=&quot;logoHtml5&quot;&gt;
                    &lt;/ion-icon&gt; &lt;/template&gt; &lt;/CardCode&gt;
                    &lt;CardCode language=&quot;html&quot;&gt; &lt;template
                    #icon&gt; &lt;ion-icon :icon=&quot;logoHtml5&quot;&gt;
                    &lt;/ion-icon&gt; &lt;/template&gt; &lt;template #code&gt;
                    &amp;lt;b&amp;gt;Hola mundo&amp;lt;/b&amp;gt;
                    &lt;/template&gt; &lt;/CardCode&gt; &lt;/div&gt;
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

// components
import { CardCode, CardAlert } from "ionic-extra-components";
import ComponentDocs from "./ComponentDocs.vue";
// end components

// vars
const tables = [
  {
    title: "Borde",
    rows: [
      {
        label: "Descripción",
        value:
          'Le indica al componente el color del borde a usar. Default options are: "primary", "secondary", "tertiary", "success", "warning", "danger", "light", "medium", and "dark". For more information on colors, see theming.',
      },
      { label: "Atributo", value: "color" },
      {
        label: "Tipo",
        value:
          '"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined',
      },
      { label: "Por defecto", value: "primary" },
    ],
  },
  {
    title: "Codigo",
    rows: [
      {
        label: "Descripción",
        value:
          "Es una de los dos formas en las que se le pueden suinistrar el codigo a el componente",
      },
      { label: "Atributo", value: "code" },
      {
        label: "Tipo",
        value: "string",
      },
      { label: "Por defecto", value: "" },
    ],
  },
  {
    title: "Color",
    rows: [
      {
        label: "Descripción",
        value:
          'Le indica al componente el color a usar. Default options are: "primary", "secondary", "tertiary", "success", "warning", "danger", "light", "medium", and "dark". For more information on colors, see theming.',
      },
      { label: "Atributo", value: "color" },
      {
        label: "Tipo",
        value:
          '"danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜ "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜ string ｜ undefined',
      },
      { label: "Por defecto", value: "undefined" },
    ],
  },
];
const anatomy = [
  {
    header: "Icon",
    content:
      "Indica el icono a mostrar en el header del componente.Si no se suministra, se usara el icono por defecto.",
  },
  {
    header: "Code",
    content:
      "Este campo mostrará el código que debe renderizar el componente. Si no se proporciona, el componente permanecerá vacío. Es necesario que el contenido esté escapado.",
  },
];
// end vars
</script>

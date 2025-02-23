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
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>Predeterminado</ion-card-title>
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

        <!-- border -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>Borde</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    Define la visibilidad del borde del componente. El borde
                    será visible únicamente cuando se especifique un color
                    válido.
                  </ion-text>
                </p>

                <a
                  href="https://ionicframework.com/docs/theming/colors"
                  target="_blank"
                >
                  <p>Documentación de Ionic Framework.</p>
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

        <!-- Codigo -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>Código</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    Permite establecer el contenido del código a mostrar
                    mediante un atributo. Esta es una de las dos formas
                    disponibles para proporcionar código al componente.
                  </ion-text>
                </p>

                <!-- note -->
                <CardAlert color="success" border :shadow="false">
                  <template #icon>
                    <ion-icon :icon="informationOutline"></ion-icon>
                  </template>
                  <template #title>Nota</template>
                  <template #content>
                    <p>
                      - Si se decide utilizar el slot, es necesario que el
                      contenido sea escapado adecuadamente.
                      <a
                        href="https://developer.mozilla.org/en-US/docs/Glossary/Escape_character"
                        target="_blank"
                        >Más información</a
                      >
                    </p>

                    <p>
                      - Si se decide utilizar el slot sin definir un lenguaje
                      específico, el contenido debe ser incluido dentro de una
                      etiqueta code.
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

        <!-- shadow -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>Sombra</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    Controla la visualización del efecto de elevación mediante
                    una sombra alrededor del componente. Este elemento visual
                    ayuda a establecer la jerarquía y profundidad en la
                    interfaz.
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
          "Define la visibilidad del borde del componente. El borde será visible únicamente cuando se especifique un color válido.",
      },
      { label: "Atributo", value: "border" },
      {
        label: "Tipo",
        value: "bolean",
      },
      { label: "Por defecto", value: "false" },
    ],
  },
  {
    title: "Codigo",
    rows: [
      {
        label: "Descripción",
        value:
          "Permite establecer el contenido del código a mostrar mediante un atributo. Esta es una de las dos formas disponibles para proporcionar código al componente.",
      },
      { label: "Atributo", value: "code" },
      {
        label: "Tipo",
        value: "string",
      },
      { label: "Por defecto", value: "undefined" },
    ],
  },
  {
    title: "Color",
    rows: [
      {
        label: "Descripción",
        value: "Especifica el esquema de color del componente.",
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
  {
    title: "Lenguaje",
    rows: [
      {
        label: "Descripción",
        value:
          "Define el lenguaje de programación del código para aplicar el resaltado de sintaxis correspondiente. La especificación correcta del lenguaje garantiza una visualización óptima del código.",
      },
      { label: "Atributo", value: "language" },
      {
        label: "Tipo",
        value:
          '"html" ｜ "javascript" ｜ "typescript" ｜ "php" ｜ "vue" ｜ "default" ',
      },
      { label: "Por defecto", value: "default" },
    ],
  },
  {
    title: "Prettier",
    rows: [
      {
        label: "Descripción",
        value:
          "Habilita o deshabilita el formateador automático Prettier para el código ingresado. Cuando está activo, aplica las reglas de formato estándar para mejorar la legibilidad del código.",
      },
      { label: "Atributo", value: "prettierFormat" },
      {
        label: "Tipo",
        value: "boolean",
      },
      { label: "Por defecto", value: "false" },
    ],
  },
  {
    title: "Sombra",
    rows: [
      {
        label: "Descripción",
        value:
          "Controla la visualización del efecto de elevación mediante una sombra alrededor del componente. Este elemento visual ayuda a establecer la jerarquía y profundidad en la interfaz.",
      },
      { label: "Atributo", value: "shadow" },
      {
        label: "Tipo",
        value: "boolean",
      },
      { label: "Por defecto", value: "true" },
    ],
  },
];
const anatomy = [
  {
    attribute: "icono",
    description:
      "Indica el icono a mostrar en el header del componente.Si no se suministra, se usara el icono por defecto.",
    name: "Icon",
  },
  {
    attribute: "code",
    description:
      "Este campo mostrará el código que debe renderizar el componente. Si no se proporciona, el componente permanecerá vacío. Es necesario que el contenido esté escapado.",
    name: "Código",
  },
];
// end vars
</script>

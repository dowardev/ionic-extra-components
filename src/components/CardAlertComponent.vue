<template>
  <ComponentDocs :anatomy :props-table="tables">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>Card alert</b> es una adaptación de una ion-card para
              diferentes tipos de alertas.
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
                <ion-card-title>Básico</ion-card-title>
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
                <ion-card-title>Borde</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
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
                <ion-card-title>Color</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      Especifica el esquema de color del componente.
                    </ion-text>
                  </p>

                  <a
                    href="https://ionicframework.com/docs/theming/colors"
                    target="_blank"
                  >
                    <p>Documentación de Ionic Framework.</p>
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
                <ion-card-title>Modo</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      Define el modo de diseño visual del componente. Por
                      defecto, se adapta automáticamente según la plataforma del
                      dispositivo (Material Design para Android o Cupertino para
                      iOS). Esta propiedad permite sobrescribir el
                      comportamiento predeterminado y forzar un estilo
                      específico.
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

// components
import { CardAlert, CardCode } from "ionic-extra-components";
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
      { label: "Por defecto", value: "primary" },
    ],
  },
  {
    title: "Modo",
    rows: [
      {
        label: "Descripción",
        value:
          "Define el modo de diseño visual del componente. Por defecto, se adapta automáticamente según la plataforma del dispositivo (Material Design para Android o Cupertino para iOS). Esta propiedad permite sobrescribir el comportamiento predeterminado y forzar un estilo específico.",
      },
      { label: "Atributo", value: "mode" },
      { label: "Tipo", value: '"ios" ｜ "md"' },
      { label: "Por defecto", value: "md" },
    ],
  },
];
const anatomy = [
  {
    attribute: "icon",
    description: "Permite añadir un ícono.",
    name: "Icono",
  },
  {
    attribute: "title",
    description: "Establece el titulo de la alerta.",
    name: "Título",
  },
  {
    attribute: "content",
    description: "Establece el contenido de la alerta.",
    name: "Contenido",
  },
];
// end vars
</script>

<style scoped>
.sect-component-description {
  margin-bottom: 16px;
}
</style>

<template>
  <ComponentDocs :props-table="tables">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>Card alertCard alert</b> es una adaptación de una ion-card para
              diferentes tipos de alertas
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

        <!-- mode -->
        <ion-row>
          <ion-col>
            <ion-card class="border-1">
              <ion-card-header>
                <ion-card-title>Modo</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <p>
                  <ion-text>
                    Al igual que una ion card de Ionic estándar este se adapta
                    al diseño del sistema operativo(md, ios)
                  </ion-text>
                </p>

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
    title: "Color",
    rows: [
      {
        label: "Descripción",
        value:
          'Le indica al componente el color de fondo a usar. Default options are: "primary", "secondary", "tertiary", "success", "warning", "danger", "light", "medium", and "dark". For more information on colors, see theming.',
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
    title: "Modo",
    rows: [
      {
        label: "Descripción",
        value: "El modo determina qué estilos de plataforma utilizar.",
      },
      { label: "Atributo", value: "mode" },
      { label: "Tipo", value: '"ios" ｜ "md"' },
      { label: "Por defecto", value: "md" },
    ],
  },
];
// end vars
</script>

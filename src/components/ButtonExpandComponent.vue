<template>
  <ComponentDocs :anatomy :props-table="tables">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>Button expand</b> agrega la funcionalidad a un ion-button para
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
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;LoadButton
                    :status=&quot;status&quot; @click=&quot;status =
                    !status&quot;&gt; &lt;template #icon-start&gt; &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { refreshOutline } from
                    &quot;ionicons/icons&quot;; import { ref } from
                    &quot;vue&quot;; const status = ref(false); &lt;/script&gt;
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
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;LoadButton
                    :status=&quot;statusButton1&quot; color=&quot;primary&quot;
                    @click=&quot;statusButton1 = !statusButton1&quot; &gt;
                    &lt;template #icon-start&gt; &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;LoadButton
                    :status=&quot;statusButton2&quot; color=&quot;success&quot;
                    @click=&quot;statusButton2 = !statusButton2&quot; &gt;
                    &lt;template #icon-start&gt; &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;LoadButton
                    :status=&quot;statusButton3&quot; color=&quot;danger&quot;
                    @click=&quot;statusButton3 = !statusButton3&quot; &gt;
                    &lt;template #icon-start&gt; &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { refreshOutline } from
                    &quot;ionicons/icons&quot;; import { LoadButton } from
                    &quot;ionic-extra-components&quot;; import { ref } from
                    &quot;vue&quot;; const statusButton1 = ref(false); const
                    statusButton2 = ref(false); const statusButton3 =
                    ref(false); &lt;/script&gt;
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
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;LoadButton
                    :status=&quot;statusButton1&quot; mode=&quot;md&quot;
                    color=&quot;primary&quot; @click=&quot;statusButton1 =
                    !statusButton1&quot; &gt; &lt;template #icon-start&gt;
                    &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;LoadButton
                    :status=&quot;statusButton2&quot; mode=&quot;ios&quot;
                    @click=&quot;statusButton2 = !statusButton2&quot; &gt;
                    &lt;template #icon-start&gt; &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { refreshOutline } from
                    &quot;ionicons/icons&quot;; import { LoadButton } from
                    &quot;ionic-extra-components&quot;; import { ref } from
                    &quot;vue&quot;; const statusButton1 = ref(false); const
                    statusButton2 = ref(false); &lt;/script&gt;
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
                <ion-card-title>Deshabilitar</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      Controla el estado de activación del botón. Cuando está
                      habilitada, el botón se renderiza en estado inactivo,
                      impidiendo la interacción del usuario y aplicando los
                      estilos visuales correspondientes.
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
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;LoadButton
                    :disabled=&quot;true&quot;&gt; &lt;template #icon-start&gt;
                    &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { refreshOutline } from
                    &quot;ionicons/icons&quot;; import { LoadButton } from
                    &quot;ionic-extra-components&quot;; &lt;/script&gt;
                  </template>
                </CardCode>
              </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>

        <!-- Relleno -->
        <ion-row>
          <ion-col>
            <ion-card class="no-shadow">
              <ion-card-header>
                <ion-card-title>Relleno</ion-card-title>
              </ion-card-header>

              <ion-card-content>
                <section class="sect-component-description">
                  <p>
                    <ion-text>
                      Define el estilo visual del botón mediante tres variantes
                      disponibles: 'solid' (relleno sólido), 'clear'
                      (transparente) y 'outline' (contorno). Cada variante se
                      adapta a diferentes contextos de interfaz y niveles de
                      énfasis visual.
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
                  :status="statusButtonFill.example1"
                  @click="toggleButtonFill({ name: 'example1' })"
                >
                  <template #icon-start>
                    <ion-icon :icon="refreshOutline"></ion-icon>
                  </template>

                  <template #message>Hola mundo</template>
                </LoadButton>

                <LoadButton
                  :fill="'outline'"
                  :status="statusButtonFill.example2"
                  @click="toggleButtonFill({ name: 'example2' })"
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
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    &lt;template&gt; &lt;ion-page&gt; &lt;div&gt; &lt;LoadButton
                    :status=&quot;statusButton1&quot; fill=&quot;solid&quot;
                    @click=&quot;statusButton1 = !statusButton1&quot; &gt;
                    &lt;template #icon-start&gt; &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;LoadButton
                    :status=&quot;statusButton2&quot; fill=&quot;clear&quot;
                    @click=&quot;statusButton2 = !statusButton2&quot; &gt;
                    &lt;template #icon-start&gt; &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;LoadButton
                    :status=&quot;statusButton3&quot; fill=&quot;outline&quot;
                    @click=&quot;statusButton3 = !statusButton3&quot; &gt;
                    &lt;template #icon-start&gt; &lt;ion-icon
                    :icon=&quot;refreshOutline&quot;&gt;&lt;/ion-icon&gt;
                    &lt;/template&gt; &lt;template #message&gt;Hola
                    mundo&lt;/template&gt; &lt;/LoadButton&gt; &lt;/div&gt;
                    &lt;/ion-page&gt; &lt;/template&gt; &lt;script setup
                    lang=&quot;ts&quot;&gt; import { IonPage } from
                    &quot;@ionic/vue&quot;; import { refreshOutline } from
                    &quot;ionicons/icons&quot;; import { LoadButton } from
                    &quot;ionic-extra-components&quot;; import { ref } from
                    &quot;vue&quot;; const statusButton1 = ref(false); const
                    statusButton2 = ref(false); const statusButton3 =
                    ref(false); &lt;/script&gt;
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
import { reactive, ref } from "vue";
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
import { LoadButton, CardCode } from "ionic-extra-components";
// import CardCode from "./PruebaComponent.vue";
import ComponentDocs from "./ComponentDocs.vue";
// end components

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

const tables = [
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
    title: "Disabled",
    rows: [
      {
        label: "Descripción",
        value:
          "Controla el estado de activación del botón. Cuando está habilitada, el botón se renderiza en estado inactivo, impidiendo la interacción del usuario y aplicando los estilos visuales correspondientes.",
      },
      { label: "Atributo", value: "disabled" },
      { label: "Tipo", value: "boolean" },
      { label: "Por defecto", value: "false" },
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
  {
    title: "Relleno",
    rows: [
      {
        label: "Descripción",
        value:
          "Define el estilo visual del botón mediante tres variantes disponibles: 'solid' (relleno sólido), 'clear' (transparente) y 'outline' (contorno). Cada variante se adapta a diferentes contextos de interfaz y niveles de énfasis visual.",
      },
      { label: "Atributo", value: "fill" },
      {
        label: "Tipo",
        value: '"clear" ｜ "default" ｜ "outline" ｜ "solid" ｜ undefined',
      },
      { label: "Por defecto", value: "solid" },
    ],
  },
];
const anatomy = [
  {
    attribute: "icon-start",
    description: "Permite añadir un ícono al comienzo del botón.",
    name: "Icono al inicio",
  },
  {
    attribute: "icon-end",
    description: "Permite añadir un ícono al final del botón.",
    name: "Icono al final",
  },
  {
    attribute: "message",
    description:
      "Este es el mensaje que se mostrará al hacer clic en el botón.",
    name: "Mensaje",
  },
];
// end vars

// functions
function toggleButton(params: { name: string }) {
  const { name } = params;

  if (name == "basic") statusButtonBasic.value = !statusButtonBasic.value;
}

function toggleButtonColor(params: { name: string }) {
  const { name } = params;
  if (name == "example1")
    statusButtonColor.example1 = !statusButtonColor.example1;
  if (name == "example2")
    statusButtonColor.example2 = !statusButtonColor.example2;
  if (name == "example3")
    statusButtonColor.example3 = !statusButtonColor.example3;
}

function toggleButtonMode(params: { name: string }) {
  const { name } = params;
  if (name == "example1")
    statusButtonMode.example1 = !statusButtonMode.example1;
  if (name == "example2")
    statusButtonMode.example2 = !statusButtonMode.example2;
  if (name == "example3")
    statusButtonMode.example3 = !statusButtonMode.example3;
}

function toggleButtonFill(params: { name: string }) {
  const { name } = params;
  if (name == "example1")
    statusButtonFill.example1 = !statusButtonFill.example1;
  if (name == "example2")
    statusButtonFill.example2 = !statusButtonFill.example2;
  if (name == "example3")
    statusButtonFill.example3 = !statusButtonFill.example3;
}
</script>

<style scoped>
.sect-component-description {
  margin-bottom: 16px;
}
</style>

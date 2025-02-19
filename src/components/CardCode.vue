<template>
  <ComponentDocs :props-table="tables">
    <template #introduction>
      <ion-row>
        <ion-col>
          <p>
            <ion-text>
              <b>CardCode</b> que te permitira visualizar bloques de codigo con
              highlight.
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

                <ion-button @click="code1()">1</ion-button>
                <ion-button @click="code2()">2</ion-button>
                <ComponentPR
                  :border="false"
                  language="typescript"
                  :shadow="false"
                  color="primary"
                >
                  <template #icon>
                    <ion-icon :icon="logoVue"> </ion-icon>
                  </template>

                  <template #code>
                    {{ code }}
                  </template>
                </ComponentPR>

                <!-- code -->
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
// import { CardCode as ComponentPR } from "ionic-extra-components";
import ComponentPR from "./PruebaComponent.vue";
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
        value:
          'Le indica al componente el color a usar. Default options are: "primary", "secondary", "tertiary", "success", "warning", "danger", "light", "medium", and "dark". For more information on colors, see theming.',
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
  {
    title: "Deshabilitado",
    rows: [
      {
        label: "Descripción",
        value: "Si es verdadero, el usuario no puede interactuar con el botón.",
      },
      { label: "Atributo", value: "disabled" },
      { label: "Tipo", value: "boolean" },
      { label: "Por defecto", value: "false" },
    ],
  },
  {
    title: "Relleno",
    rows: [
      {
        label: "Descripción",
        value:
          'Establezca el valor "transparente" para un botón transparente que se parezca a un botón plano, el valor "contorno" para un botón transparente con borde o el valor "sólido" para un botón con fondo relleno.',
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
const code = ref("function pr(params:{n:string}) { console.log(params); }");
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
function code1() {
  code.value = "function pr(params:{n:string}) { console.log(arams); }";
}
function code2() {
  code.value = "function pr222222(params:{n:string}) { console.log(arams); }";
}
</script>

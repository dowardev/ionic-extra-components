<template>
  <ion-row>
    <ion-col>
      <h1>Button expand</h1>
    </ion-col>
  </ion-row>

  <ion-row>
    <ion-col>
      <p>
        <ion-text>
          Button expand agrega la funcionalidad a un ion-button para expandirse
        </ion-text>
      </p>
    </ion-col>
  </ion-row>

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
        <ion-card class="border">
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
        <ion-card class="border">
          <ion-card-header>
            <ion-card-title>Color</ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <p>
              <ion-text>
                Soporta los colores básicos de Ionic al igual que los creados
                por el usuario usando la
                <a
                  href="https://ionicframework.com/docs/theming/colors#new-color-creator"
                  target="_blank"
                  >herramienta
                </a>
                de Ionic.
              </ion-text>
            </p>

            <LoadButton
              :color="'primary'"
              :status="statusButtonColor.example1"
              @click="toggleButtonColor({ name: 'example1' })"
            >
              <template #icon-start>
                <ion-icon :icon="refreshOutline"></ion-icon>
              </template>

              <template #message>Hola mundo</template>
            </LoadButton>

            <LoadButton
              :color="'success'"
              :status="statusButtonColor.example2"
              @click="toggleButtonColor({ name: 'example2' })"
            >
              <template #icon-start>
                <ion-icon :icon="refreshOutline"></ion-icon>
              </template>

              <template #message>Hola mundo</template>
            </LoadButton>

            <LoadButton
              :color="'danger'"
              :status="statusButtonColor.example3"
              @click="toggleButtonColor({ name: 'example3' })"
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

    <!-- mode -->
    <ion-row>
      <ion-col>
        <ion-card class="border">
          <ion-card-header>
            <ion-card-title>Modo</ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <p>
              <ion-text>
                Al igual que un boton de Ionic estandar este se adapata al
                diseño del sistema operativo(md, ios)
              </ion-text>
            </p>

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
          </ion-card-content>
        </ion-card>
      </ion-col>
    </ion-row>

    <!-- disabled -->
    <ion-row>
      <ion-col>
        <ion-card class="border">
          <ion-card-header>
            <ion-card-title>Deshabilitar</ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <LoadButton :disabled="true">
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

    <!-- Relleno -->
    <ion-row>
      <ion-col>
        <ion-card class="border">
          <ion-card-header>
            <ion-card-title>Relleno</ion-card-title>
          </ion-card-header>

          <ion-card-content>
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
          </ion-card-content>
        </ion-card>
      </ion-col>
    </ion-row>
  </section>

  <!-- props -->
  <section>
    <ion-row>
      <ion-col>
        <h2>Propiedades</h2>
      </ion-col>
    </ion-row>

    <ion-row>
      <ion-col>
        <ion-row v-for="(table, index) in tables" :key="index">
          <ion-col>
            <ion-row>
              <ion-col>
                <h3>{{ table.title }}</h3>
              </ion-col>
            </ion-row>

            <table style="border: 1px solid #b3b4b7">
              <tbody>
                <tr
                  v-for="(row, rowIndex) in table.rows"
                  :key="rowIndex"
                  style="border-bottom: 1px solid #b3b3b3"
                >
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>{{ row.label }}</strong>
                  </td>
                  <td class="ion-padding">{{ row.value }}</td>
                </tr>
              </tbody>
            </table>
          </ion-col>
        </ion-row>
      </ion-col>
    </ion-row>
  </section>
</template>

<script setup lang="ts">
import { refreshOutline } from "ionicons/icons";
import { reactive, ref } from "vue";

// components
import { LoadButton } from "ionic-extra-components";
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
ion-card.border {
  box-shadow:
    rgba(0, 0, 0, 0.02) 0px 1px 3px 0px,
    rgba(27, 31, 35, 0.15) 0px 0px 0px 1px;
}
</style>

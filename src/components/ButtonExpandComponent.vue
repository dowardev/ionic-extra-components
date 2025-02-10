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
              :status="statusButtonBasic"
              :color="'primary'"
              @click="toggleButton({ name: 'basic' })"
            >
              <template #icon-start>
                <ion-icon :icon="refreshOutline"></ion-icon>
              </template>

              <template #message>Hola mundo</template>
            </LoadButton>

            <LoadButton
              :status="statusButtonBasic"
              :color="'success'"
              @click="toggleButton({ name: 'basic' })"
            >
              <template #icon-start>
                <ion-icon :icon="refreshOutline"></ion-icon>
              </template>

              <template #message>Hola mundo</template>
            </LoadButton>

            <LoadButton
              :status="statusButtonBasic"
              :color="'danger'"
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
              :status="statusButtonBasic"
              :mode="'md'"
              @click="toggleButton({ name: 'basic' })"
            >
              <template #icon-start>
                <ion-icon :icon="refreshOutline"></ion-icon>
              </template>

              <template #message>Hola mundo</template>
            </LoadButton>

            <LoadButton
              :status="statusButtonBasic"
              :mode="'ios'"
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

    <!-- disabled -->
    <ion-row>
      <ion-col>
        <ion-card class="border">
          <ion-card-header>
            <ion-card-title>Deshabilitar</ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <LoadButton :status="statusButtonBasic" :disabled="true">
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
              :status="statusButtonBasic"
              :fill="'clear'"
              @click="toggleButton({ name: 'basic' })"
            >
              <template #icon-start>
                <ion-icon :icon="refreshOutline"></ion-icon>
              </template>

              <template #message>Hola mundo</template>
            </LoadButton>

            <LoadButton
              :status="statusButtonBasic"
              :fill="'outline'"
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
        <!-- color -->
        <ion-row>
          <ion-col>
            <ion-row>
              <ion-col>
                <h3>Color</h3>
              </ion-col>
            </ion-row>

            <table style="border: 1px solid #b3b4b7">
              <tbody>
                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Descripción</strong>
                  </td>

                  <td class="ion-padding">
                    Le indica al componente el color a usar.Default options are:
                    "primary", "secondary", "tertiary", "success", "warning",
                    "danger", "light", "medium", and "dark". For more
                    information on colors, see theming.
                  </td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Atributo</strong>
                  </td>

                  <td class="ion-padding">color</td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Tipo</strong>
                  </td>

                  <td class="ion-padding">
                    "danger" ｜ "dark" ｜ "light" ｜ "medium" ｜ "primary" ｜
                    "secondary" ｜ "success" ｜ "tertiary" ｜ "warning" ｜
                    string ｜ undefined
                  </td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Por defecto</strong>
                  </td>

                  <td class="ion-padding">primary</td>
                </tr>
              </tbody>
            </table>
          </ion-col>
        </ion-row>

        <!-- mode -->
        <ion-row>
          <ion-col>
            <ion-row>
              <ion-col>
                <h3>Modo</h3>
              </ion-col>
            </ion-row>

            <table style="border: 1px solid #b3b4b7">
              <tbody>
                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Descripción</strong>
                  </td>

                  <td class="ion-padding">
                    El modo determina qué estilos de plataforma utilizar.
                  </td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Atributo</strong>
                  </td>

                  <td class="ion-padding">mode</td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Tipo</strong>
                  </td>

                  <td class="ion-padding">"ios" ｜ "md"</td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Por defecto</strong>
                  </td>

                  <td class="ion-padding">md</td>
                </tr>
              </tbody>
            </table>
          </ion-col>
        </ion-row>

        <!-- disabled -->
        <ion-row>
          <ion-col>
            <ion-row>
              <ion-col>
                <h3>Deshabilitado</h3>
              </ion-col>
            </ion-row>

            <table style="border: 1px solid #b3b4b7">
              <tbody>
                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Descripción</strong>
                  </td>

                  <td class="ion-padding">
                    Si es verdadero, el usuario no puede interactuar con el
                    botón.
                  </td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Atributo</strong>
                  </td>

                  <td class="ion-padding">disabled</td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Tipo</strong>
                  </td>

                  <td class="ion-padding">boolean</td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Por defecto</strong>
                  </td>

                  <td class="ion-padding">false</td>
                </tr>
              </tbody>
            </table>
          </ion-col>
        </ion-row>

        <!-- fill -->
        <ion-row>
          <ion-col>
            <ion-row>
              <ion-col>
                <h3>Relleno</h3>
              </ion-col>
            </ion-row>

            <table style="border: 1px solid #b3b4b7">
              <tbody>
                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Descripción</strong>
                  </td>

                  <td class="ion-padding">
                    Establezca el valor "transparente" para un botón
                    transparente que se parezca a un botón plano, el valor
                    "contorno" para un botón transparente con borde o el valor
                    "sólido" para un botón con fondo relleno.
                  </td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Atributo</strong>
                  </td>

                  <td class="ion-padding">disabled</td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Tipo</strong>
                  </td>

                  <td class="ion-padding">
                    "clear" ｜ "default" ｜ "outline" ｜ "solid" ｜ undefined
                  </td>
                </tr>

                <tr style="border-bottom: 1px solid #b3b3b3">
                  <td
                    class="ion-padding"
                    style="border-right: 1px solid #b3b4b7"
                  >
                    <strong>Por defecto</strong>
                  </td>

                  <td class="ion-padding">solid</td>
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
import { LoadButton } from "ionic-extra-components";
import { refreshOutline } from "ionicons/icons";
import { ref } from "vue";

// vars
const statusButtonBasic = ref(false);
// end vars

// functions
function toggleButton(params: { name: string }) {
  const { name } = params;

  if (name == "basic") statusButtonBasic.value = !statusButtonBasic.value;
}
</script>

<style scoped>
ion-card.border {
  box-shadow:
    rgba(0, 0, 0, 0.02) 0px 1px 3px 0px,
    rgba(27, 31, 35, 0.15) 0px 0px 0px 1px;
}
</style>

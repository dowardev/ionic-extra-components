<template>
  <ion-row>
    <ion-col>
      <p>
        <ion-text>
          Estos componentes han sido creados con esmero para ampliar y mejorar
          las funcionalidades de tus proyectos de Ionic Framework, facilitando
          una integración sin alterar el diseño original de tus aplicaciones. Se
          adaptan naturalmente a los estilos definidos en tu archivo
          variables.css, brindándote una experiencia visual y técnica de
          calidad.
        </ion-text>
      </p>
    </ion-col>
  </ion-row>

  <!-- instalation -->
  <ion-row>
    <ion-col>
      <ion-row>
        <ion-col>
          <h2>Instalación</h2>
          <p>Usa el gestor de paquetes de tu preferencia</p>
        </ion-col>
      </ion-row>

      <ion-row>
        <ion-col>
          <ion-card class="border-1">
            <ion-card-content>
              <ion-segment
                :value="instalationOptionSelected"
                @ion-change="instalationOptionSelected = $event.detail.value"
              >
                <ion-segment-button
                  value="pnpm"
                  @click="instalationOptionSelected = 'pnpm'"
                >
                  <ion-label> pnpm </ion-label>
                </ion-segment-button>

                <ion-segment-button
                  value="npm"
                  @click="instalationOptionSelected = 'npm'"
                >
                  <ion-label>npm</ion-label>
                </ion-segment-button>

                <ion-segment-button
                  value="yarn"
                  @click="instalationOptionSelected = 'yarn'"
                >
                  <ion-label>yarn</ion-label>
                </ion-segment-button>
              </ion-segment>

              <ion-row class="ion-padding">
                <ion-col>
                  <ion-item
                    v-if="instalationOptionSelected == 'pnpm'"
                    button
                    @click="
                      copyToClipboard({ text: 'pnpm i ionic-components' })
                    "
                  >
                    <ion-label>pnpm i ionic-components</ion-label>
                    <ion-icon :icon="copyOutline"></ion-icon>
                  </ion-item>

                  <ion-item
                    v-if="instalationOptionSelected == 'npm'"
                    button
                    @click="copyToClipboard({ text: 'npm i ionic-components' })"
                  >
                    <ion-label>npm i ionic-components</ion-label>
                    <ion-icon :icon="copyOutline"></ion-icon>
                  </ion-item>

                  <ion-item
                    v-if="instalationOptionSelected == 'yarn'"
                    button
                    @click="
                      copyToClipboard({ text: 'yarn add ionic-components' })
                    "
                  >
                    <ion-label>yarn add ionic-components</ion-label>
                    <ion-icon :icon="copyOutline"></ion-icon>
                  </ion-item>
                </ion-col>
              </ion-row>
            </ion-card-content>
          </ion-card>
        </ion-col>
      </ion-row>
    </ion-col>
  </ion-row>

  <!-- compatibility -->
  <ion-row>
    <ion-col>
      <ion-row>
        <ion-col><h2>Compatibilidad</h2></ion-col>
      </ion-row>

      <ion-row>
        <ion-col>
          <ion-item>
            <ion-label>Ionic/Vue</ion-label>
            <ion-chip color="success">Habilitado</ion-chip>
          </ion-item>

          <ion-item>
            <ion-label>Ionic/Angular</ion-label>
            <ion-chip color="warning">Proximamente</ion-chip>
          </ion-item>

          <ion-item>
            <ion-label>Ionic/React</ion-label>
            <ion-chip color="warning">Proximamente</ion-chip>
          </ion-item>
        </ion-col>
      </ion-row>
    </ion-col>
  </ion-row>

  <!-- contribute -->
  <ion-row>
    <ion-col>
      <ion-row>
        <ion-col>
          <h2>Contribuir</h2>
          <p>
            Este proyecto esta dirigido a toda la comunidad de Ionic Framework
            te invito a participar y hacer de este proyecto algo mas grande.
          </p>
        </ion-col>
      </ion-row>

      <ion-row>
        <ion-col>
          <ion-item>
            <ion-label>Comparte</ion-label>
          </ion-item>

          <ion-item>
            <ion-label>Crea tus componentes</ion-label>
          </ion-item>

          <ion-item>
            <ion-label>Envíame tus ideas</ion-label>
          </ion-item>
        </ion-col>
      </ion-row>
    </ion-col>
  </ion-row>
</template>

<script setup lang="ts">
import { copyOutline } from "ionicons/icons";
import { ref } from "vue";
import {
  IonRow,
  IonCol,
  IonText,
  IonCard,
  IonCardContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonIcon,
  IonItem,
  IonChip,
  toastController,
} from "@ionic/vue";
import { Clipboard } from "@capacitor/clipboard";

// vars
const instalationOptionSelected = ref<"pnpm" | "npm" | "yarn">("pnpm");
// end vars

// functions
async function copyToClipboard(params: { text: string }) {
  const { text } = params;

  try {
    await Clipboard.write({
      string: text,
    });
    showToast("Copiado al portapapeles");
  } catch (err) {
    console.error("Error al copiar al portapapeles:", err);
  }
}

async function showToast(message: string) {
  const toast = await toastController.create({
    message: message,
    duration: 2000,
    position: "bottom",
  });
  await toast.present();
}
</script>

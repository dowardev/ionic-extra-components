<template>
  <DocsPageLayout>
    <div class="docs-main">
    <ion-row>
    <ion-col>
      <p>
        <ion-text>{{ getTranslation({ key: "intro.description" }) }}</ion-text>
      </p>
    </ion-col>
  </ion-row>

  <!-- instalation -->
  <ion-row>
    <ion-col>
      <ion-row>
        <ion-col>
          <h2>{{ getTranslation({ key: "intro.installation.title" }) }}</h2>
          <p>{{ getTranslation({ key: "intro.installation.description" }) }}</p>
        </ion-col>
      </ion-row>

      <ion-row>
        <ion-col>
          <ion-card class="shadow1">
            <ion-card-content>
              <ion-segment
                :value="instalationOptionSelected"
                @ion-change="instalationOptionSelected = $event.detail.value as 'pnpm' | 'npm' | 'yarn'"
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
                      copyToClipboard({
                        text: getTranslation({
                          key: 'intro.installation.commands.pnpm',
                        }),
                      })
                    "
                  >
                    <ion-label>{{
                      getTranslation({
                        key: "intro.installation.commands.pnpm",
                      })
                    }}</ion-label>
                    <ion-icon :icon="copyOutline"></ion-icon>
                  </ion-item>

                  <ion-item
                    v-if="instalationOptionSelected == 'npm'"
                    button
                    @click="
                      copyToClipboard({
                        text: getTranslation({
                          key: 'intro.installation.commands.npm',
                        }),
                      })
                    "
                  >
                    <ion-label>{{
                      getTranslation({ key: "intro.installation.commands.npm" })
                    }}</ion-label>
                    <ion-icon :icon="copyOutline"></ion-icon>
                  </ion-item>

                  <ion-item
                    v-if="instalationOptionSelected == 'yarn'"
                    button
                    @click="
                      copyToClipboard({
                        text: getTranslation({
                          key: 'intro.installation.commands.yarn',
                        }),
                      })
                    "
                  >
                    <ion-label>{{
                      getTranslation({
                        key: "intro.installation.commands.yarn",
                      })
                    }}</ion-label>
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
        <ion-col
          ><h2>
            {{ getTranslation({ key: "intro.compatibility.title" }) }}
          </h2></ion-col
        >
      </ion-row>

      <ion-row>
        <ion-col>
          <ion-item>
            <ion-label>{{
              getTranslation({ key: "intro.compatibility.ionicVue" })
            }}</ion-label>
            <ion-chip color="success">{{
              getTranslation({ key: "intro.compatibility.enabled" })
            }}</ion-chip>
          </ion-item>

          <ion-item>
            <ion-label>{{
              getTranslation({ key: "intro.compatibility.ionicAngular" })
            }}</ion-label>
            <ion-chip color="warning">{{
              getTranslation({ key: "intro.compatibility.comingSoon" })
            }}</ion-chip>
          </ion-item>

          <ion-item>
            <ion-label>{{
              getTranslation({ key: "intro.compatibility.ionicReact" })
            }}</ion-label>
            <ion-chip color="warning">{{
              getTranslation({ key: "intro.compatibility.comingSoon" })
            }}</ion-chip>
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
          <h2>{{ getTranslation({ key: "intro.contribute.title" }) }}</h2>
          <p>{{ getTranslation({ key: "intro.contribute.description" }) }}</p>
        </ion-col>
      </ion-row>

      <ion-row>
        <ion-col>
          <ion-item>
            <ion-label>{{
              getTranslation({ key: "intro.contribute.share" })
            }}</ion-label>
          </ion-item>

          <ion-item>
            <ion-label>{{
              getTranslation({ key: "intro.contribute.createComponents" })
            }}</ion-label>
          </ion-item>

          <ion-item>
            <ion-label>{{
              getTranslation({ key: "intro.contribute.sendIdeas" })
            }}</ion-label>
          </ion-item>
        </ion-col>
      </ion-row>
    </ion-col>
  </ion-row>
  </div>
</DocsPageLayout>
</template>

<script setup lang="ts">
import DocsPageLayout from "./DocsPageLayout.vue"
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

// controllers
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();
// end controllers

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

function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
</script>

<style scoped>
.docs-main {
  max-width: 860px;
  margin: 0 auto;
}
</style>

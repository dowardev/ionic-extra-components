<template>
  <ion-row>
    <ion-col>
      <p>
        <ion-text>{{ $t("intro.description") }}</ion-text>
      </p>
    </ion-col>
  </ion-row>

  <!-- instalation -->
  <ion-row>
    <ion-col>
      <ion-row>
        <ion-col>
          <h2>{{ $t("intro.installation.title") }}</h2>
          <p>{{ $t("intro.installation.description") }}</p>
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
                      copyToClipboard({
                        text: $t('intro.installation.commands.pnpm'),
                      })
                    "
                  >
                    <ion-label>{{
                      $t("intro.installation.commands.pnpm")
                    }}</ion-label>
                    <ion-icon :icon="copyOutline"></ion-icon>
                  </ion-item>

                  <ion-item
                    v-if="instalationOptionSelected == 'npm'"
                    button
                    @click="
                      copyToClipboard({
                        text: $t('intro.installation.commands.npm'),
                      })
                    "
                  >
                    <ion-label>{{
                      $t("intro.installation.commands.npm")
                    }}</ion-label>
                    <ion-icon :icon="copyOutline"></ion-icon>
                  </ion-item>

                  <ion-item
                    v-if="instalationOptionSelected == 'yarn'"
                    button
                    @click="
                      copyToClipboard({
                        text: $t('intro.installation.commands.yarn'),
                      })
                    "
                  >
                    <ion-label>{{
                      $t("intro.installation.commands.yarn")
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
          ><h2>{{ $t("intro.compatibility.title") }}</h2></ion-col
        >
      </ion-row>

      <ion-row>
        <ion-col>
          <ion-item>
            <ion-label>{{ $t("intro.compatibility.ionicVue") }}</ion-label>
            <ion-chip color="success">{{
              $t("intro.compatibility.enabled")
            }}</ion-chip>
          </ion-item>

          <ion-item>
            <ion-label>{{ $t("intro.compatibility.ionicAngular") }}</ion-label>
            <ion-chip color="warning">{{
              $t("intro.compatibility.comingSoon")
            }}</ion-chip>
          </ion-item>

          <ion-item>
            <ion-label>{{ $t("intro.compatibility.ionicReact") }}</ion-label>
            <ion-chip color="warning">{{
              $t("intro.compatibility.comingSoon")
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
          <h2>{{ $t("intro.contribute.title") }}</h2>
          <p>{{ $t("intro.contribute.description") }}</p>
        </ion-col>
      </ion-row>

      <ion-row>
        <ion-col>
          <ion-item>
            <ion-label>{{ $t("intro.contribute.share") }}</ion-label>
          </ion-item>

          <ion-item>
            <ion-label>{{ $t("intro.contribute.createComponents") }}</ion-label>
          </ion-item>

          <ion-item>
            <ion-label>{{ $t("intro.contribute.sendIdeas") }}</ion-label>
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
import { useI18n } from "vue-i18n";

// vars
const instalationOptionSelected = ref<"pnpm" | "npm" | "yarn">("pnpm");
const { t } = useI18n();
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

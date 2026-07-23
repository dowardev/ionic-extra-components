<template>
  <section class="playground-section">
    <ion-row>
      <ion-col>
        <h2>{{ getTranslation({ key: 'componentPlayground.title' }) }}</h2>
      </ion-col>
    </ion-row>

    <ion-row>
      <ion-col size="12" size-md="6">
        <ion-card class="ion-margin-bottom">
          <ion-card-header>
            <ion-card-title>
              {{ getTranslation({ key: 'componentPlayground.controlsTitle' }) }}
            </ion-card-title>
            <ion-card-subtitle>
              {{ getTranslation({ key: 'componentPlayground.controlsSubtitle' }) }}
            </ion-card-subtitle>
          </ion-card-header>
          <ion-card-content>
            <slot name="controls" />
          </ion-card-content>
        </ion-card>
      </ion-col>

      <ion-col size="12" size-md="6">
        <ion-card class="ion-margin-bottom">
          <ion-card-header style="flex-direction: column; align-items: stretch;">
            <ion-segment v-model="previewTab">
              <ion-segment-button value="preview">
                {{ getTranslation({ key: 'componentPlayground.previewTitle' }) }}
              </ion-segment-button>
              <ion-segment-button value="code">
                {{ getTranslation({ key: 'componentPlayground.exampleCodeTitle' }) }}
              </ion-segment-button>
            </ion-segment>
          </ion-card-header>
          <ion-card-content>

            <div v-if="previewTab === 'preview'" class="demo-preview">
              <slot name="preview" />
            </div>
            <div v-else>
              <CardCode
                language="vue"
                :prettier-format="true"
                :code="exampleCode"
                :show-copy-button="true"
              >
                <template #icon>
                  <ion-icon :icon="logoVue" />
                </template>
              </CardCode>
            </div>
          </ion-card-content>
        </ion-card>
      </ion-col>
    </ion-row>
  </section>
</template>

<script setup lang="ts">
// 1. Imports
import {
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonGrid,
  IonIcon,
  IonSegment,
  IonSegmentButton,
} from "@ionic/vue";
import { logoVue } from "ionicons/icons";
import { CardCode } from "@dowar/ionic-extra-vue";

// 2. Composable imports
import { ref } from "vue";

// 5. Props & Emits
defineProps<{
  componentName: string;
  exampleCode: string;
}>();

// 6. Vars & const
const previewTab = ref('preview');

// 10. Functions
import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();

function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
</script>

<style scoped>
.playground-section {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--ion-color-step-200);
}

.demo-preview {
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 16px;
}
.demo-preview > :deep(*) {
  width: 100%;
}
code {
  background: var(--ion-color-step-100);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}
ion-segment {
  margin-bottom: 16px;
}
</style>

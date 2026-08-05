<template>
  <section class="playground-section" aria-labelledby="playground-title">
    <h2 id="playground-title">{{ getTranslation({ key: 'componentPlayground.title' }) }}</h2>

    <ion-row>
      <ion-col>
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
    </ion-row>

    <ion-row>
      <ion-col>
        <ion-card class="ion-margin-bottom">
          <ion-card-header style="flex-direction: column; align-items: stretch;">
            <ion-segment v-model="previewTab" aria-label="Alternar vista">
              <ion-segment-button value="preview">
                <ion-icon slot="start" :icon="eyeOutline" aria-hidden="true" />
                {{ getTranslation({ key: 'componentPlayground.previewTitle' }) }}
                <ion-badge v-if="previewTab === 'preview'" color="success" class="ion-margin-start">
                  {{ getTranslation({ key: 'componentPlayground.liveBadge' }) }}
                </ion-badge>
              </ion-segment-button>
              <ion-segment-button value="code">
                <ion-icon slot="start" :icon="codeOutline" aria-hidden="true" />
                {{ getTranslation({ key: 'componentPlayground.exampleCodeTitle' }) }}
              </ion-segment-button>
            </ion-segment>
          </ion-card-header>
          <ion-card-content>
            <div v-if="previewTab === 'preview'" class="demo-preview" role="region" aria-label="Vista previa del componente">
              <slot name="preview" />
            </div>
            <div v-else>
              <CardCode :shadow="false"
                language="vue"
                :prettier-format="true"
                :border="true"
                :code="exampleCode"
                :show-copy-button="true"
              >
                <template #icon>
                  <ion-icon :icon="logoVue" aria-hidden="true" />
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
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonBadge,
} from "@ionic/vue";
import { logoVue, eyeOutline, codeOutline } from "ionicons/icons";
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
  margin-top: var(--space-2xl);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--ion-background-color-step-200);
}

.demo-preview {
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: var(--space-md);
}

.demo-preview > :deep(*) {
  width: 100%;
}

ion-segment {
  margin-bottom: var(--space-md);
}

ion-segment-button {
  --padding-start: var(--space-md);
  --padding-end: var(--space-md);
  height: 40px;
}

ion-segment-button ion-icon {
  font-size: 1.125rem;
}

ion-segment-button ion-badge {
  font-size: 0.625rem;
  font-weight: 600;
}
</style>
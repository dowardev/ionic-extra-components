<template>
  <section class="playground-section">
    <ion-row>
      <ion-col>
        <h2>{{ getTranslation({ key: 'componentPlayground.title' }) }}</h2>
      </ion-col>
    </ion-row>

    <ion-grid>
      <ion-row>
        <ion-col size="12" size-lg="6">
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

        <ion-col size="12" size-lg="6">
          <ion-card class="ion-margin-bottom">
            <ion-card-header>
              <ion-card-title>
                {{ getTranslation({ key: 'componentPlayground.previewTitle' }) }}
                <ion-chip slot="end" color="success" size="small">
                  {{ getTranslation({ key: 'componentPlayground.liveBadge' }) }}
                </ion-chip>
              </ion-card-title>
            </ion-card-header>
            <ion-card-content class="demo-preview">
              <slot name="preview" />
            </ion-card-content>
          </ion-card>
        </ion-col>

        <ion-col size="12" size-lg="6">
          <ion-card class="ion-margin-bottom">
            <ion-card-header>
              <ion-card-title>
                {{ getTranslation({ key: 'componentPlayground.exampleCodeTitle' }) }}
              </ion-card-title>
            </ion-card-header>
            <ion-card-content>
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
            </ion-card-content>
          </ion-card>
        </ion-col>

        <ion-col v-if="!hidePropsDoc" size="12" size-lg="6">
          <ion-card>
            <ion-card-header>
              <ion-card-title>
                {{ getTranslation({ key: 'componentPlayground.propsDocTitle' }) }}
              </ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <ion-grid>
                <ion-row class="ion-hide-md-down header-row">
                  <ion-col size="4"><strong>{{ getTranslation({ key: 'componentPlayground.propLabel' }) }}</strong></ion-col>
                  <ion-col size="4"><strong>{{ getTranslation({ key: 'componentPlayground.typeLabel' }) }}</strong></ion-col>
                  <ion-col size="2"><strong>{{ getTranslation({ key: 'componentPlayground.defaultLabel' }) }}</strong></ion-col>
                  <ion-col size="2"><strong>{{ getTranslation({ key: 'componentPlayground.descriptionLabel' }) }}</strong></ion-col>
                </ion-row>
                <ion-row v-for="prop in propsDoc" :key="prop.name" class="prop-row">
                  <ion-col size="12" size-md="4" :data-label="getTranslation({ key: 'componentPlayground.propLabel' })">
                    <ion-text color="primary"><code>{{ prop.name }}</code></ion-text>
                  </ion-col>
                  <ion-col size="12" size-md="4" :data-label="getTranslation({ key: 'componentPlayground.typeLabel' })">
                    <ion-text><code>{{ prop.type }}</code></ion-text>
                  </ion-col>
                  <ion-col size="12" size-md="2" :data-label="getTranslation({ key: 'componentPlayground.defaultLabel' })">
                    <ion-badge color="medium">{{ prop.default }}</ion-badge>
                  </ion-col>
                  <ion-col size="12" size-md="2" :data-label="getTranslation({ key: 'componentPlayground.descriptionLabel' })">
                    <ion-text><small>{{ prop.description }}</small></ion-text>
                  </ion-col>
                </ion-row>
              </ion-grid>
            </ion-card-content>
          </ion-card>
        </ion-col>
      </ion-row>
    </ion-grid>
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
  IonBadge,
  IonText,
  IonIcon,
  IonChip,
} from "@ionic/vue";
import { logoVue } from "ionicons/icons";
import { CardCode } from "@dowar/ionic-extra-vue";

// 2. Composable imports
// (none)

// 3. Child components
// (none)

// 4. Types
interface PropDocItem {
  name: string;
  type: string;
  description: string;
  default: string;
}

// 5. Props & Emits
defineProps<{
  componentName: string;
  propsDoc: PropDocItem[];
  exampleCode: string;
  hidePropsDoc?: boolean;
}>();

// 6. Vars & const
// (none)

// 7. Watch
// (none)

// 8. Computed
// (none)

// 9. Lifecycle
// (none)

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
.header-row {
  border-bottom: 2px solid var(--ion-color-step-200);
  padding-bottom: 8px;
  margin-bottom: 8px;
}
.prop-row {
  padding: 12px 0;
  border-bottom: 1px solid var(--ion-color-step-100);
}
.prop-row:last-child {
  border-bottom: none;
}
code {
  background: var(--ion-color-step-100);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}
.demo-preview {
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 767px) {
  .prop-row ion-col {
    padding-block: 2px;
  }
  .prop-row ion-col::before {
    content: attr(data-label);
    display: inline-block;
    font-weight: 600;
    font-size: 0.75rem;
    color: var(--ion-color-medium);
    margin-right: 0.5rem;
    min-width: 4.5rem;
  }
}
</style>

<template>
  <ion-grid class="docs-grid">
    <ion-row class="docs-row">
      <ion-col class="docs-col-main" size="12" :size-lg="hasSidebar ? '8' : '12'" :size-xl="hasSidebar ? '9' : '12'">
        <div class="docs-main">
          <slot name="introduction">{{
            getTranslation({ key: "componentDocs.introduction" })
          }}</slot>
          <slot name="examples">{{
            getTranslation({ key: "componentDocs.examples" })
          }}</slot>
          <slot name="playground" />
        </div>
      </ion-col>

      <ion-col v-if="hasSidebar" class="docs-col-sidebar" size="12" size-lg="4" size-xl="3">
        <div class="docs-sidebar">
          <ion-segment v-model="sidebarTab">
            <ion-segment-button value="props">
              {{ getTranslation({ key: "componentDocs.properties" }) }}
            </ion-segment-button>
            <ion-segment-button value="anatomy">
              {{ getTranslation({ key: "componentDocs.anatomy" }) }}
            </ion-segment-button>
          </ion-segment>

          <section v-if="sidebarTab === 'props'">
            <ion-card v-for="(table, index) in props.props" :key="index" class="border-1">
              <ion-card-header>
                <ion-card-title>
                  {{ table.name }}
                </ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-list>
                  <p>
                    <b>{{ getTranslation({ key: "componentDocs.description" }) }}</b>
                  </p>
                  <p>{{ table.description }}</p>
                  <hr class="style1" />
                  <p>
                    <b>{{ getTranslation({ key: "componentDocs.attribute" }) }}</b>
                  </p>
                  <p>{{ table.attribute }}</p>
                  <hr class="style1" />
                  <p>
                    <b>{{ getTranslation({ key: "componentDocs.type" }) }}</b>
                  </p>
                  <p>{{ table.type }}</p>
                  <hr class="style1" />
                  <p>
                    <b>{{ getTranslation({ key: "componentDocs.default" }) }}</b>
                  </p>
                  <p>{{ table.default }}</p>
                </ion-list>
              </ion-card-content>
            </ion-card>
          </section>

          <section v-if="sidebarTab === 'anatomy'">
            <ion-card v-for="(item, indexAnatomy) in props.anatomy" :key="indexAnatomy" class="border-1">
              <ion-card-header>
                <ion-card-title>
                  {{ item.name }}
                </ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-list>
                  <p>
                    <b>{{ getTranslation({ key: "componentDocs.attribute" }) }}</b>
                  </p>
                  <p>{{ item.attribute }}</p>
                  <hr class="style1" />
                  <p>
                    <b>{{ getTranslation({ key: "componentDocs.description" }) }}</b>
                  </p>
                  <p>{{ item.description }}</p>
                </ion-list>
              </ion-card-content>
            </ion-card>
          </section>
        </div>
      </ion-col>
    </ion-row>
  </ion-grid>
</template>

<script setup lang="ts">
import { IonRow, IonCol, IonGrid, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonSegment, IonSegmentButton } from "@ionic/vue";
import { withDefaults, defineProps, ref, computed } from "vue";

import TranslationComponent from "@/controllers/translationController";
const translationComponent = new TranslationComponent();

interface AnatomyItem {
  attribute: string;
  description: string;
  name: string;
}

interface PropsTableItem {
  name: string;
  description: string;
  attribute: string;
  type: string;
  default: string;
}

const props = withDefaults(
  defineProps<{
    anatomy?: AnatomyItem[];
    props?: PropsTableItem[];
  }>(),
  {
    anatomy: () => [] as AnatomyItem[],
    props: () => [] as PropsTableItem[],
  },
);

const hasSidebar = computed(() => props.props.length > 0 || props.anatomy.length > 0);
const sidebarTab = ref('props');

function getTranslation(params: { key: string }) {
  const { key } = params;
  return translationComponent.getTranslation({ key });
}
</script>

<style scoped>
@media (min-width: 992px) {
  .docs-grid {
    height: 100%;
  }
  .docs-row {
    height: 100%;
  }
  .docs-col-main {
    height: 100%;
    overflow-y: auto;
  }
  .docs-col-sidebar {
    height: 100%;
    overflow-y: auto;
  }
}
.docs-col-main,
.docs-col-sidebar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.docs-col-main::-webkit-scrollbar,
.docs-col-sidebar::-webkit-scrollbar {
  width: 0;
  background: transparent;
}
.docs-sidebar {
  padding-right: 8px;
}
.docs-sidebar ion-segment {
  margin-bottom: 16px;
}

.docs-main {
  max-width: 860px;
  margin: 0 auto;
}
</style>

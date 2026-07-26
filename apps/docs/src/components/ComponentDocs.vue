<template>
  <ion-grid class="docs-grid">
    <ion-row class="docs-row">
      <ion-col class="docs-col-main" size="12">
        <div class="docs-main">
          <slot name="introduction"/>

          <div v-if="hasSidebar" class="play-toggle-wrapper">
            <ion-button fill="outline" size="small" @click="toggleMode">
              <ion-icon :icon="isPlayground ? closeOutline : playOutline" slot="start"/>
              {{ isPlayground ? t({ key: 'docViewer.docs' }) : t({ key: 'docViewer.play' }) }}
            </ion-button>
            <ion-button
              v-if="isPlayground && !isDesktop"
              fill="clear"
              size="small"
              @click="togglePropsMenu"
              class="ion-margin-start"
            >
              <ion-icon :icon="listOutline" slot="start"/>
              {{ t({ key: 'docViewer.props' }) }}
            </ion-button>
          </div>

          <slot v-if="!isPlayground" name="examples"/>

          <Transition name="fade">
            <div v-if="isPlayground" key="playground">
              <slot name="playground"/>
            </div>
          </Transition>

          <section v-if="!isPlayground && props.props.length" class="docs-bottom-section">
            <h2>{{ t({ key: 'componentDocs.properties' }) }}</h2>
            <ion-card v-for="(table, index) in props.props" :key="index" class="border-1">
              <ion-card-header>
                <ion-card-title>{{ table.name }}</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-list>
                  <p><b>{{ t({ key: 'componentDocs.description' }) }}</b></p>
                  <p>{{ table.description }}</p>
                  <hr class="style1"/>
                  <p><b>{{ t({ key: 'componentDocs.attribute' }) }}</b></p>
                  <p>{{ table.attribute }}</p>
                  <hr class="style1"/>
                  <p><b>{{ t({ key: 'componentDocs.type' }) }}</b></p>
                  <p>{{ table.type }}</p>
                  <hr class="style1"/>
                  <p><b>{{ t({ key: 'componentDocs.default' }) }}</b></p>
                  <p>{{ table.default }}</p>
                </ion-list>
              </ion-card-content>
            </ion-card>
          </section>

          <section v-if="!isPlayground && props.anatomy.length" class="docs-bottom-section">
            <h2>{{ t({ key: 'componentDocs.anatomy' }) }}</h2>
            <ion-card v-for="(item, indexAnatomy) in props.anatomy" :key="indexAnatomy" class="border-1">
              <ion-card-header>
                <ion-card-title>{{ item.name }}</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-list>
                  <p><b>{{ t({ key: 'componentDocs.attribute' }) }}</b></p>
                  <p>{{ item.attribute }}</p>
                  <hr class="style1"/>
                  <p><b>{{ t({ key: 'componentDocs.description' }) }}</b></p>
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
import {
  IonRow,
  IonCol,
  IonGrid,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonButton,
  IonIcon,
  menuController,
} from "@ionic/vue"
import { withDefaults, defineProps, ref, computed, watch, inject } from "vue"
import { playOutline, closeOutline, listOutline } from "ionicons/icons"

import TranslationComponent from "@/controllers/translationController"
const translationComponent = new TranslationComponent()

import { useDocViewer } from "@/composables/useDocViewer"

interface AnatomyItem {
  attribute: string
  description: string
  name: string
}

interface PropsTableItem {
  name: string
  description: string
  attribute: string
  type: string
  default: string
}

interface DocPropsMenuState {
  props: PropsTableItem[]
  anatomy: AnatomyItem[]
}

const props = withDefaults(
  defineProps<{
    anatomy?: AnatomyItem[]
    props?: PropsTableItem[]
  }>(),
  {
    anatomy: () => [] as AnatomyItem[],
    props: () => [] as PropsTableItem[],
  },
)

const { isPlayground, isDesktop, toggleMode } = useDocViewer()

const menuState = inject("docPropsMenuState") as DocPropsMenuState

const hasSidebar = computed(() => props.props.length > 0 || props.anatomy.length > 0)

watch(
  [() => props.props, () => props.anatomy],
  ([p, a]) => {
    menuState.props = p
    menuState.anatomy = a
  },
  { immediate: true },
)

async function togglePropsMenu() {
  await menuController.toggle("doc-props-menu")
}

function t(params: { key: string }) {
  const { key } = params
  return translationComponent.getTranslation({ key })
}
</script>

<style scoped>
.docs-main {
  max-width: 860px;
  margin: 0 auto;
}

.play-toggle-wrapper {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--ion-background-color, #ffffff);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  padding-top: 16px;
  padding-bottom: 16px;
}

.docs-bottom-section {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--ion-color-step-200);
}

.docs-bottom-section h2 {
  margin-bottom: 16px;
}

.docs-col-main {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.docs-col-main::-webkit-scrollbar {
  width: 0;
  background: transparent;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

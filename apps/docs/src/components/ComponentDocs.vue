<template>
  <ion-grid class="docs-grid">
    <ion-row class="docs-row">
      <ion-col class="docs-col-main" size="12">
        <div class="docs-main">
          <header v-if="title" class="component-intro">
            <h1 class="component-intro-title">{{ title }}</h1>
            <p v-if="description" class="component-intro-lead">{{ description }}</p>
          </header>
          <slot v-else name="introduction" />

          <div v-if="hasSidebar" class="play-toggle-wrapper">
            <ion-button
              fill="outline"
              size="small"
              :aria-label="isPlayground ? t({ key: 'docViewer.docs' }) : t({ key: 'docViewer.play' })"
              @click="toggleMode"
            >
              <ion-icon slot="start" :icon="isPlayground ? closeOutline : playOutline" aria-hidden="true" />
              {{ isPlayground ? t({ key: 'docViewer.docs' }) : t({ key: 'docViewer.play' }) }}
            </ion-button>
            <ion-button
              v-if="isPlayground && !isDesktop"
              fill="clear"
              size="small"
              class="ion-margin-start"
              :aria-label="t({ key: 'docViewer.props' })"
              @click="togglePropsMenu"
            >
              <ion-icon slot="start" :icon="listOutline" aria-hidden="true" />
              {{ t({ key: 'docViewer.props' }) }}
            </ion-button>
          </div>

          <slot v-if="!isPlayground" name="examples" />

          <Transition name="fade">
            <div v-if="isPlayground" key="playground">
              <slot name="playground" />
            </div>
          </Transition>

          <!-- PROPS TABLE - Semantic HTML <table> for tabular data -->
          <section
            v-if="!isPlayground && propsData.length"
            class="docs-bottom-section"
            aria-labelledby="props-heading"
          >
            <h2 id="props-heading">{{ t({ key: 'componentDocs.properties' }) }}</h2>

            <ion-card v-for="(prop, index) in propsData" :key="index" class="docs-prop-card">
              <ion-card-content>
                <div class="prop-header">
                  <code class="prop-name">{{ prop.name }}</code>
                </div>

                <table class="prop-table">
                  <tbody>
                    <tr>
                      <th scope="row">{{ t({ key: 'componentDocs.description' }) }}</th>
                      <td>{{ prop.description }}</td>
                    </tr>
                    <tr>
                      <th scope="row">{{ t({ key: 'componentDocs.attribute' }) }}</th>
                      <td>
                        <code>{{ prop.attribute }}</code>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">{{ t({ key: 'componentDocs.type' }) }}</th>
                      <td>
                        <code class="prop-type">{{ formatType(prop.type) }}</code>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">{{ t({ key: 'componentDocs.default' }) }}</th>
                      <td>
                        <code v-if="prop.default !== ''">{{ prop.default }}</code>
                        <span v-else class="text-muted">—</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </ion-card-content>
            </ion-card>
          </section>

          <!-- ANATOMY - Same <table> pattern -->
          <section
            v-if="!isPlayground && anatomyData.length"
            class="docs-bottom-section"
            aria-labelledby="anatomy-heading"
          >
            <h2 id="anatomy-heading">{{ t({ key: 'componentDocs.anatomy' }) }}</h2>
            <ion-card v-for="(item, indexAnatomy) in anatomyData" :key="indexAnatomy" class="docs-prop-card">
              <ion-card-header>
                <div class="prop-header">
                  <ion-card-title>{{ item.name }}</ion-card-title>
                </div>
              </ion-card-header>
              <ion-card-content>
                <table class="prop-table">
                  <tbody>
                    <tr>
                      <th scope="row">{{ t({ key: 'componentDocs.attribute' }) }}</th>
                      <td>
                        <code>{{ item.attribute }}</code>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">{{ t({ key: 'componentDocs.description' }) }}</th>
                      <td>{{ item.description }}</td>
                    </tr>
                  </tbody>
                </table>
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
  IonButton,
  IonIcon,
  menuController,
} from "@ionic/vue"
import { withDefaults, defineProps, computed, watch, inject } from "vue"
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
    title?: string
    description?: string
  }>(),
  {
    anatomy: () => [] as AnatomyItem[],
    props: () => [] as PropsTableItem[],
    title: "",
    description: "",
  },
)

const { isPlayground, isDesktop, toggleMode } = useDocViewer()

const menuState = inject("docPropsMenuState") as DocPropsMenuState

const hasSidebar = computed(() => props.props.length > 0 || props.anatomy.length > 0)

const propsData = computed(() => props.props)
const anatomyData = computed(() => props.anatomy)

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

function formatType(type: string): string {
  // Pretty print union types: "string | number | boolean" -> "string \| number \| boolean"
  return type.replace(/\|/g, ' \\| ')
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

/* Component introduction header */
.component-intro {
  margin-bottom: 40px;
}

.component-intro-title {
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.2;
  margin: 0 0 12px;
  color: var(--ion-text-color);
}

.component-intro-lead {
  font-size: 1.0625rem;
  line-height: 1.6;
  margin: 0;
  color: var(--ion-text-color);
}

.play-toggle-wrapper {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--ion-background-color);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid var(--ion-background-color-step-200);
}

.docs-bottom-section {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--ion-background-color-step-200);
}

.docs-bottom-section h2 {
  margin-bottom: 16px;
  font-size: 1.125rem;
  font-weight: 600;
}

.docs-col-main {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.docs-col-main::-webkit-scrollbar {
  display: none;
}

/* Prop table typography */
.prop-type {
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 0.8125rem;
}

.text-muted {
  color: var(--ion-text-color-step-400);
  font-style: italic;
}

/* Prop header - card title row with copy button */
.prop-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.prop-name {
  font-weight: 600;
  font-size: 0.9375rem;
}

@media (prefers-reduced-motion: no-preference) {
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.15s ease;
  }
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
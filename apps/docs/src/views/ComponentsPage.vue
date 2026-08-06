<template>
  <ion-page>
    <ion-split-pane when="lg" content-id="main">
      <ion-menu
        menu-id="components-menu"
        content-id="main"
        style="--side-max-width: 340px"
      >
        <ion-header mode="ios" class="ion-no-border">
          <ion-toolbar>
            <ion-title> Ionic components </ion-title>
          </ion-toolbar>
        </ion-header>

        <ion-content>
          <ComponentsListComponent />
        </ion-content>
      </ion-menu>

      <ion-menu
        v-if="isPlayground"
        side="end"
        menu-id="doc-props-menu"
        content-id="main"
      >
        <ion-header mode="ios" class="ion-no-border">
          <ion-toolbar>
            <ion-title>{{ getTranslation({ key: 'componentDocs.properties' }) }}</ion-title>
          </ion-toolbar>
        </ion-header>
        <ion-content :force-overscroll="false">
          <ion-segment v-if="hasMenuContent" v-model="menuTab">
            <ion-segment-button value="props">
              {{ getTranslation({ key: 'componentDocs.properties' }) }}
            </ion-segment-button>
            <ion-segment-button value="anatomy">
              {{ getTranslation({ key: 'componentDocs.anatomy' }) }}
            </ion-segment-button>
          </ion-segment>

          <section v-if="menuTab === 'props'">
            <DocsPropCard v-for="(table, index) in menuState.props" :key="index" variant="prop" :prop="table" />
          </section>

          <section v-if="menuTab === 'anatomy'">
            <DocsPropCard
              v-for="(item, indexAnatomy) in menuState.anatomy"
              :key="indexAnatomy"
              variant="anatomy"
              :item="item"
            />
          </section>
        </ion-content>
      </ion-menu>

      <ion-router-outlet id="main" />
    </ion-split-pane>
  </ion-page>
</template>

<script setup lang="ts">
// 1. Imports (vue/ionicons/ionic)
import {
  IonContent,
  IonPage,
  IonMenu,
  IonSplitPane,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonRouterOutlet,
  IonSegment,
  IonSegmentButton,
} from "@ionic/vue"
import { reactive, ref, computed, provide } from "vue"

// 2. Composable imports
import { useDocViewer } from "@/composables/useDocViewer"
import { useDocsPage } from "@/composables/useDocsPage"

// 3. Child components
import ComponentsListComponent from "@/components/ComponentsListComponent.vue"
import DocsPropCard from "@/components/DocsPropCard.vue"

// 4. Types (import type only)
import type { DocPropsMenuState } from "@/types/docProps"

// 6. Vars & const
const { isPlayground } = useDocViewer()
const { getTranslation } = useDocsPage()
const menuState = reactive<DocPropsMenuState>({ props: [], anatomy: [] })
provide("docPropsMenuState", menuState)
const menuTab = ref("props")

// 8. Computed
const hasMenuContent = computed(
  () => menuState.props.length > 0 || menuState.anatomy.length > 0,
)
</script>

<style scoped>
ion-segment {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--ion-background-color, #ffffff);
}
</style>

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
            <ion-card v-for="(table, index) in menuState.props" :key="index" class="border-1">
              <ion-card-header>
                <ion-card-title>{{ table.name }}</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-list>
                  <p><b>{{ getTranslation({ key: 'componentDocs.description' }) }}</b></p>
                  <p>{{ table.description }}</p>
                  <hr class="style1" />
                  <p><b>{{ getTranslation({ key: 'componentDocs.attribute' }) }}</b></p>
                  <p>{{ table.attribute }}</p>
                  <hr class="style1" />
                  <p><b>{{ getTranslation({ key: 'componentDocs.type' }) }}</b></p>
                  <p>{{ table.type }}</p>
                  <hr class="style1" />
                  <p><b>{{ getTranslation({ key: 'componentDocs.default' }) }}</b></p>
                  <p>{{ table.default }}</p>
                </ion-list>
              </ion-card-content>
            </ion-card>
          </section>

          <section v-if="menuTab === 'anatomy'">
            <ion-card v-for="(item, indexAnatomy) in menuState.anatomy" :key="indexAnatomy" class="border-1">
              <ion-card-header>
                <ion-card-title>{{ item.name }}</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <ion-list>
                  <p><b>{{ getTranslation({ key: 'componentDocs.attribute' }) }}</b></p>
                  <p>{{ item.attribute }}</p>
                  <hr class="style1" />
                  <p><b>{{ getTranslation({ key: 'componentDocs.description' }) }}</b></p>
                  <p>{{ item.description }}</p>
                </ion-list>
              </ion-card-content>
            </ion-card>
          </section>
        </ion-content>
      </ion-menu>

      <ion-router-outlet id="main" />
    </ion-split-pane>
  </ion-page>
</template>

<script setup lang="ts">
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
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
} from "@ionic/vue"
import ComponentsListComponent from "@/components/ComponentsListComponent.vue"
import { reactive, ref, computed, provide } from "vue"
import { useDocViewer } from "@/composables/useDocViewer"
import { useDocsPage } from "@/composables/useDocsPage"

const { isPlayground } = useDocViewer()
const { getTranslation } = useDocsPage()

interface PropsTableItem {
  name: string
  description: string
  attribute: string
  type: string
  default: string
}

interface AnatomyItem {
  attribute: string
  description: string
  name: string
}

interface DocPropsMenuState {
  props: PropsTableItem[]
  anatomy: AnatomyItem[]
}

const menuState = reactive<DocPropsMenuState>({ props: [], anatomy: [] })
provide("docPropsMenuState", menuState)

const menuTab = ref("props")
const hasMenuContent = computed(() => menuState.props.length > 0 || menuState.anatomy.length > 0)
</script>

<style scoped>
ion-segment {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--ion-background-color, #ffffff);
}
</style>

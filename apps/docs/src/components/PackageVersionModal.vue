<template>
  <ion-header>
    <ion-toolbar>
      <ion-title>{{ getTranslation({ key: 'packageVersion.modal.title' }) }}</ion-title>
      <ion-buttons slot="end">
        <ion-button @click="$emit('close')">{{ getTranslation({ key: 'common.close' }) }}</ion-button>
      </ion-buttons>
    </ion-toolbar>
  </ion-header>

  <ion-content>
    <ion-segment v-model="filterPhase">
      <ion-segment-button value="all">{{ getTranslation({ key: 'packageVersion.phases.all' }) }}</ion-segment-button>
      <ion-segment-button value="alfa">{{ getTranslation({ key: 'packageVersion.phases.alfa' }) }}</ion-segment-button>
      <ion-segment-button value="beta">{{ getTranslation({ key: 'packageVersion.phases.beta' }) }}</ion-segment-button>
      <ion-segment-button value="rc">{{ getTranslation({ key: 'packageVersion.phases.rc' }) }}</ion-segment-button>
      <ion-segment-button value="stable">{{ getTranslation({ key: 'packageVersion.phases.stable' }) }}</ion-segment-button>
    </ion-segment>

    <ion-list>
      <ion-item
        v-for="major in filteredMajors"
        :key="major.major"
        button
        @click="$emit('select', major.major)"
      >
        <ion-label>
          <h3>{{ major.latest }}</h3>
          <ion-chip :color="phaseColor(major.phase)" size="small">{{ phaseLabel(major.phase) }}</ion-chip>
        </ion-label>
        <ion-icon
          v-if="major.major === selectedMajor"
          slot="end"
          :icon="checkmark"
          color="primary"
        />
      </ion-item>
    </ion-list>
  </ion-content>
</template>

<script setup lang="ts">
// 1. Imports
import {
  IonButton,
  IonButtons,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from "@ionic/vue";
import { checkmark } from "ionicons/icons";
import { computed, ref, type Ref } from "vue";

// 2. Composable imports
import { phaseColor, phaseLabel, type Major, type PackagePhase } from "@/composables/usePackageStatus";
import TranslationComponent from "@/controllers/translationController";

// 4. Types
type Filter = 'all' | PackagePhase

// 5. Props & Emits
const props = defineProps<{
  selectedMajor: number
  majors: Major[]
}>()

defineEmits<{
  (e: 'select', major: number): void
  (e: 'close'): void
}>()

// 6. Vars & const
const translationComponent = new TranslationComponent();
const filterPhase: Ref<Filter> = ref('all')

// 8. Computed
const filteredMajors = computed(() => {
  if (filterPhase.value === 'all') return props.majors
  return props.majors.filter((m) => m.phase === filterPhase.value)
})

// 10. Functions
function getTranslation(params: { key: string }) {
  return translationComponent.getTranslation(params)
}
</script>

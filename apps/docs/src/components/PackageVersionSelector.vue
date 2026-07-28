<template>
  <ion-item button @click="isModalOpen = true">
    <ion-label position="stacked">{{ getTranslation({ key: 'packageVersion.selector.label' }) }}</ion-label>
    <span>v{{ selectedMajorObj.major }}</span>
    <ion-chip slot="end" :color="phaseColor(selectedMajorObj.phase)" size="small">
      {{ phaseLabel(selectedMajorObj.phase) }}
    </ion-chip>
  </ion-item>

  <ion-modal :is-open="isModalOpen" @did-dismiss="isModalOpen = false">
    <PackageVersionModal
      :selected-major="selectedMajor"
      :majors="majorsReversed"
      @close="isModalOpen = false"
      @select="onSelectMajor"
    />
  </ion-modal>
</template>

<script setup lang="ts">
// 1. Imports (vue/ionicons/ionic)
import { IonChip, IonItem, IonLabel, IonModal } from "@ionic/vue";
import { computed, ref } from "vue";

// 2. Composable imports
import { phaseColor, phaseLabel, usePackageStatus } from "@/composables/usePackageStatus";
import TranslationComponent from "@/controllers/translationController";

// 3. Child components
import PackageVersionModal from "@/components/PackageVersionModal.vue";

// 6. Vars & const
const translationComponent = new TranslationComponent();
const { status } = usePackageStatus();
const isModalOpen = ref(false);
const selectedMajor = ref<number>(status.majors[status.majors.length - 1].major);

// 8. Computed
const selectedMajorObj = computed(
  () => status.majors.find((m) => m.major === selectedMajor.value)!,
);
const majorsReversed = computed(
  () => [...status.majors].reverse(),
);

// 10. Functions
function getTranslation(params: { key: string }) {
  return translationComponent.getTranslation(params);
}

function onSelectMajor(major: number) {
  selectedMajor.value = major;
  isModalOpen.value = false;
}
</script>

<template>
  <!-- No ion-page — this is a reusable component -->
  <ion-card>
    <ion-card-header>
      <ion-card-title>
        <slot name="title" />
      </ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <!-- content -->
      <slot />
    </ion-card-content>
  </ion-card>

  <!-- popovers -->
  <!-- end popovers -->

  <!-- alerts -->
  <!-- end alerts -->

  <!-- modals -->
  <!-- end modals -->
</template>

<script setup lang="ts">
// 1. Imports (vue/ionicons/ionic)
import { ref, computed } from 'vue'
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/vue'

// 2. Composable imports
// import { useMyComposable } from '@/lib/composables/useMyComposable'

// 3. Child components
// import ChildComponent from './ChildComponent.vue'

// 4. Types (import type only)

// 5. Props & Emits
defineProps<{
  title?: string
}>()

defineEmits<{
  action: [value: string]
}>()

// 6. Vars & const
const isActive = ref(false)

// 7. Watch
// watch(() => props.title, (val) => { ... })

// 8. Computed
const computedValue = computed(() => isActive.value ? 'active' : 'inactive')

// 9. Lifecycle
// onMounted(() => { ... })

// 10. Functions (named parameters pattern)
function handleAction(params: { value: string }) {
  const { value } = params
  isActive.value = !isActive.value
}
</script>

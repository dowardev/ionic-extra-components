<template>
  <ion-row class="ion-align-items-center ion-wrap-nowrap ion-no-padding asb-row">
    <ion-col class="ion-no-padding asb-primary-col">
      <ion-button
        :fill="fill"
        :color="color"
        :disabled="disabled"
        :size="size"
        :mode="mode"
        class="asb-primary-btn"
        @click="emit('click', $event)"
      >
        <ion-icon
          v-if="icon"
          slot="start"
          :icon="icon"
        />
        <slot name="icon-start" />
        <slot>{{ label }}</slot>
        <slot name="icon-end" />
      </ion-button>
    </ion-col>

    <ion-col class="ion-no-padding" size="auto">
      <ion-button
        :id="triggerId"
        :fill="fillSecondary"
        :color="color"
        :disabled="disabled"
        :size="size"
        :mode="mode"
      >
        <ion-icon :icon="iconSecondary" />
      </ion-button>
    </ion-col>

    <ion-popover
      :trigger="triggerId"
      trigger-action="click"
      @did-present="emit('popoverDidPresent')"
      @did-dismiss="emit('popoverDidDismiss')"
    >
      <slot name="popover-content" />
    </ion-popover>
  </ion-row>
</template>

<script setup lang="ts">
// 1. Imports (vue/ionicons/ionic)
import { IonButton, IonCol, IonIcon, IonPopover, IonRow } from '@ionic/vue'
import { chevronDownOutline } from 'ionicons/icons'
import { ref } from 'vue'

// 2. Composable imports — none

// 3. Child components — none

// 4. Types — none

// 5. Props & Emits
const props = withDefaults(
  defineProps<{
    label?: string
    color?: 'danger' | 'dark' | 'light' | 'medium' | 'primary' | 'secondary' | 'success' | 'tertiary' | 'warning' | (string & {})
    fill?: 'clear' | 'outline' | 'solid' | 'default'
    fillSecondary?: 'clear' | 'outline' | 'solid' | 'default'
    disabled?: boolean
    size?: 'default' | 'small' | 'large'
    mode?: 'md' | 'ios'
    icon?: string
    iconSecondary?: string | object
  }>(),
  {
    label: '',
    color: 'primary',
    fill: 'solid',
    fillSecondary: 'solid',
    disabled: false,
    size: 'default',
    mode: 'md',
    iconSecondary: chevronDownOutline,
  },
)

const emit = defineEmits<{
  click: [event: MouseEvent]
  popoverDidPresent: []
  popoverDidDismiss: []
}>()

// 6. Vars & const
const triggerId = `action-split-trigger-${crypto.randomUUID()}`

// 7. Watch — none

// 8. Computed — none

// 9. Lifecycle — none

// 10. Functions — none
</script>

<style scoped>
.asb-row {
  display: flex;
  gap: 4px;
}

.asb-primary-col {
  flex: 1;
  min-width: 0;
}

.asb-primary-btn {
  width: 100%;
}
</style>

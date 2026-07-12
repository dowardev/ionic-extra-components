<template>
  <div style="display: flex; gap: 4px; align-items: center">
    <ion-button
      :fill="fill"
      :color="color"
      :disabled="disabled"
      :size="size"
      :mode="mode"
      style="flex: 1"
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

    <ion-popover
      :trigger="triggerId"
      trigger-action="click"
      @did-present="emit('popoverDidPresent')"
      @did-dismiss="emit('popoverDidDismiss')"
    >
      <slot name="popover-content" />
    </ion-popover>
  </div>
</template>

<script setup lang="ts">
import { IonButton, IonIcon, IonPopover } from "@ionic/vue";
import { chevronDownOutline } from "ionicons/icons";
import { ref } from "vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    color?: "danger" | "dark" | "light" | "medium" | "primary" | "secondary" | "success" | "tertiary" | "warning" | (string & {});
    fill?: "clear" | "outline" | "solid" | "default";
    fillSecondary?: "clear" | "outline" | "solid" | "default";
    disabled?: boolean;
    size?: "default" | "small" | "large";
    mode?: "md" | "ios";
    icon?: string;
    iconSecondary?: string | object;
  }>(),
  {
    label: "",
    color: "primary",
    fill: "solid",
    fillSecondary: "solid",
    disabled: false,
    size: "default",
    mode: "md",
    iconSecondary: chevronDownOutline,
  },
);

const emit = defineEmits<{
  click: [event: MouseEvent];
  popoverDidPresent: [];
  popoverDidDismiss: [];
}>();

// Generate unique ID for each instance to prevent ID conflicts
const triggerId = ref(`action-split-trigger-${Math.random().toString(36).substr(2, 9)}`);
</script>

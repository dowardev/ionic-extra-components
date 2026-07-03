<template>
  <ion-button
    :mode="props.mode"
    :class="[
      config.status ? 'btn-refresh-expanded' : 'btn-refresh-normal',
      config.shadow == false ? 'no-shadow' : '',
    ]"
    :disabled="config.disabled"
    :fill="config.fill"
    :color="config.color"
    :ripple-effect="false"
  >
    <div
      v-if="$slots['icon-start']"
      slot="start"
      :class="{ 'ion-padding-end': config.status }"
    >
      <slot name="icon-start"></slot>
    </div>

    <transition name="fade-refresh">
      <span v-if="config.status">
        <slot name="message"></slot>
      </span>
    </transition>

    <div
      v-if="$slots['icon-end']"
      slot="end"
      :class="{ 'ion-padding-start': config.status }"
    >
      <slot name="icon-end"></slot>
    </div>
  </ion-button>
</template>

<script setup lang="ts">
import { reactive, watch } from "vue";
import { IonButton } from "@ionic/vue";

// component props
const props = withDefaults(
  defineProps<{
    status?: boolean;
color?: "danger" | "dark" | "light" | "medium" | "primary" | "secondary" | "success" | "tertiary" | "warning" | (string & {});
    mode?: "md" | "ios";
    disabled?: boolean;
    fill?: "clear" | "outline" | "solid" | "default";
    shadow?: boolean;
  }>(),
  {
    status: false,
    color: "primary",
    disabled: false,
    fill: "solid",
    shadow: true,
  },
);
defineExpose({ updateConfig });
// end component props

// vars
const config = reactive({
  status: props.status,
  fill: props.fill,
  color: props.color,
  mode: props.mode,
  disabled: props.disabled,
  shadow: props.shadow,
});
// end vars

// life
watch(
  () => props.status,
  (newValue) => {
    config.status = newValue;
  },
);
watch(
  () => props.fill,
  (newValue) => {
    config.fill = newValue;
  },
);
watch(
  () => props.color,
  (newValue) => {
    config.color = newValue;
  },
);
watch(
  () => props.shadow,
  (newValue) => {
    config.shadow = newValue;
  },
);
// end life

// functions
function updateConfig(params: {
  status?: boolean;
  fill?: "clear" | "outline" | "solid" | "default";
color?: "danger" | "dark" | "light" | "medium" | "primary" | "secondary" | "success" | "tertiary" | "warning" | (string & {});
  designMode?: "md" | "ios";
  disabled?: boolean;
}) {
  const { status, fill, color, designMode, disabled } = params;
  if (status !== undefined) config.status = status;
  if (fill !== undefined) config.fill = fill;
  if (color !== undefined) config.color = color;
  if (designMode !== undefined) config.mode = designMode;
  if (disabled !== undefined) config.disabled = disabled;
}
</script>

<style scoped>
.btn-refresh-normal {
  width: 50px;
  transition: width 0.4s ease, opacity 0.3s ease;
}

.btn-refresh-expanded {
  width: 150px;
  transition: width 0.4s ease, opacity 0.3s ease;
}

.fade-refresh-enter-active,
.fade-refresh-leave-active {
  transition: opacity 0.3s ease;
}
.fade-refresh-enter,
.fade-refresh-leave-to {
  opacity: 0;
}
.no-shadow {
  --box-shadow: none;
}

@media (prefers-reduced-motion: reduce) {
  .btn-refresh-normal,
  .btn-refresh-expanded {
    transition: none;
  }
  .fade-refresh-enter-active,
  .fade-refresh-leave-active {
    transition: none;
  }
}
</style>

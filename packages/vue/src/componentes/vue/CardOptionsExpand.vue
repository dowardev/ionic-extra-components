<template>
  <ion-card
    ref="cardRef"
    :style="{
      margin: '0px',
      '--ion-color-current': `var(--ion-color-${props.border.color})`,
    }"
    :class="{
      'card-expand-shadow': shadow,
      'card-expand-no-shadow': !shadow,
      'border-animated': border.active && border.type === 'animated',
      'border-solid': border.active && border.type === 'solid',
    }"
  >
    <slot name="header"></slot>

    <div v-show="isExpanded">
      <slot name="content"></slot>
    </div>
  </ion-card>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, nextTick } from "vue";
import { Animation, createAnimation } from "@ionic/vue";
import type { ComponentPublicInstance } from "vue";

// component props
const props = withDefaults(
  defineProps<{
    expanded?: boolean;
    shadow?: boolean;
    border?: {
      active: boolean;
      type: "solid" | "animated";
      color: string;
    };
  }>(),
  {
    expanded: false,
    shadow: true,
    border: () => ({
      active: false,
      type: "solid",
      color: "primary",
    }),
  },
);
const emit = defineEmits<{
  'expanded-change': [expanded: boolean]
}>();
// end component props

// vars
const cardRef = ref<HTMLElement | ComponentPublicInstance | null>(null);
const isExpanded = ref(false);
let expandAnimation: Animation;
let contractAnimation: Animation;
// end vars

// life
onMounted(() => {
  const element = getCardElement();
  if (element) {
    expandAnimation = createAnimation()
      .addElement(element)
      .duration(200)
      .beforeStyles({
        height: `${element.offsetHeight}px`,
        display: "block",
      })
      .afterStyles({
        height: "auto",
        display: "block",
      });

    contractAnimation = createAnimation()
      .addElement(element)
      .duration(300)
      .beforeStyles({
        height: "auto",
        display: "block",
      })
      .afterStyles({
        display: "block",
      });
  }
});

watch(
  () => props.expanded,
  (newVal) => {
    if (newVal !== isExpanded.value) {
      toggleExpand();
    }
  },
  { immediate: true },
);
watch(
  () => props.border.color,
  (newColor) => {
    const element = getCardElement();
    if (element) {
      element.style.setProperty(
        "--ion-color-current",
        `var(--ion-color-${newColor})`,
      );
    }
  },
  { immediate: true },
);
// end life

// functions
function getReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getCardElement(): HTMLElement | null {
  const refValue = cardRef.value;
  if (!refValue) return null;
  if (refValue instanceof HTMLElement) return refValue;
  return (refValue.$el as HTMLElement | undefined) ?? null;
}

async function toggleExpand() {
  if (getReducedMotion()) {
    isExpanded.value = !isExpanded.value;
    emit("expanded-change", isExpanded.value);
    return;
  }

  if (isExpanded.value) {
    const element = getCardElement();
    if (element) {
      await nextTick();
      const height = element.offsetHeight;
      contractAnimation.keyframes([
        { offset: 0, height: `${height}px` },
        { offset: 1, height: "55px" },
      ]);
    }
    contractAnimation?.stop();
    isExpanded.value = false;
    await contractAnimation?.play();
  } else {
    const element = getCardElement();
    if (element) {
      isExpanded.value = true;
      await nextTick();
      const finalHeight = element.scrollHeight;
      isExpanded.value = false;

      expandAnimation.keyframes([
        { offset: 0, height: "55px" },
        { offset: 1, height: `${finalHeight}px` },
      ]);
    }
    expandAnimation?.stop();
    isExpanded.value = true;
    await expandAnimation?.play();
  }
  emit("expanded-change", isExpanded.value);
}
</script>

<style scoped>
@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@keyframes rotate {
  to {
    --angle: 360deg;
  }
}

.border-animated {
  border: 2px solid transparent;
  border-radius: var(--ion-border-radius, 8px);
  background:
    linear-gradient(var(--background), var(--background)) padding-box,
    conic-gradient(
        from var(--angle),
        color-mix(in srgb, var(--ion-color-current) 20%, white) 0%,
        color-mix(in srgb, var(--ion-color-current) 40%, white) 20%,
        color-mix(in srgb, var(--ion-color-current) 60%, white) 40%,
        color-mix(in srgb, var(--ion-color-current) 80%, white) 60%,
        var(--ion-color-current) 80%,
        color-mix(in srgb, var(--ion-color-current) 20%, white) 95%
      )
      border-box;
  animation: 2.5s rotate linear infinite;
}

.border-solid {
  border: 2px solid var(--ion-color-current);
  border-radius: var(--ion-border-radius, 8px);
}

ion-card {
  border: 2px solid transparent;
}

.card-expand-shadow,
.card-expand-shadow::part(native) {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.card-expand-no-shadow,
.card-expand-no-shadow::part(native) {
  box-shadow: none;
}

@media (prefers-reduced-motion: reduce) {
  .border-animated {
    animation: none;
    border: 2px solid var(--ion-color-current);
  }
}
</style>

<template>
  <ion-card ref="cardRef">
    <div style="cursor: pointer" @click="toggleExpand">
      <slot name="header"></slot>
    </div>

    <div v-show="isExpanded">
      <slot name="content"></slot>
    </div>
  </ion-card>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, nextTick } from "vue";
import { Animation, createAnimation } from "@ionic/vue";

// component props
const props = defineProps({
  expanded: {
    type: Boolean,
    default: false,
  },
});
defineExpose({ toggleExpand });
const emit = defineEmits(["expanded-change"]);
// end component props

// vars
const cardRef = ref<HTMLElement | null>(null);
const isExpanded = ref(false);
let expandAnimation: Animation;
let contractAnimation: Animation;
// end vars

// life
onMounted(() => {
  if (cardRef.value) {
    const element = cardRef.value;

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
    console.log(newVal);
    if (newVal !== isExpanded.value) {
      toggleExpand();
    }
  },
);
// end life

// functions
async function toggleExpand() {
  if (isExpanded.value) {
    if (cardRef.value) {
      const height = cardRef.value.offsetHeight;
      contractAnimation.keyframes([
        { offset: 0, height: `${height}px` },
        { offset: 1, height: "55px" },
      ]);
    }
    contractAnimation?.stop();
    isExpanded.value = false;
    await contractAnimation?.play();
  } else {
    if (cardRef.value) {
      isExpanded.value = true;
      await nextTick();
      const finalHeight = cardRef.value.scrollHeight;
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
.container {
  overflow: hidden;
}
</style>

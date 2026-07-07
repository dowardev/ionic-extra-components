<template>
  <ion-card
    :style="{ border: '1px solid ' + borderCardColor }"
    :color="props.background ? props.color : ''"
  >
    <ion-row class="ion-padding-start">
      <ion-col>
        <div style="display: flex">
          <div style="display: flex; align-items: center">
            <div
              v-if="$slots.icon || props.icon"
              style="
                border-radius: 50%;
                display: flex;
                justify-content: center;
                width: 52px;
                height: 50px;
                align-items: center;
              "
              :style="{
                'background-color': !props.background ? colorF : 'white',
                border: !props.background ? '1px solid' + colorF : '',
                color: props.background ? colorF : 'white',
              }"
              class="ion-padding"
            >
              <slot v-if="$slots.icon" name="icon"></slot>
              <ion-icon v-else-if="props.icon" :icon="props.icon"></ion-icon>
            </div>
          </div>

          <div>
            <ion-card-header>
              <ion-card-title>
                <slot v-if="$slots.title" name="title"></slot>
                <span v-else-if="props.title">{{ props.title }}</span>
              </ion-card-title>

              <ion-card-subtitle v-if="$slots['sub-title'] || props.subTitle">
                <slot v-if="$slots['sub-title']" name="sub-title"></slot>
                <span v-else-if="props.subTitle">{{ props.subTitle }}</span>
              </ion-card-subtitle>
            </ion-card-header>
          </div>
        </div>
      </ion-col>
    </ion-row>

    <ion-row v-if="$slots.content || props.content">
      <ion-col size="11">
        <ion-card-content>
          <div>
            <slot v-if="$slots.content" name="content"></slot>
            <p v-else-if="props.content">
              <!-- eslint-disable-next-line vue/no-v-html, vue/no-v-text-v-html-on-component -->
              <ion-text v-html="props.content"></ion-text>
            </p>
          </div>
        </ion-card-content>
      </ion-col>
    </ion-row>
  </ion-card>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import {
  IonCard,
  IonCardContent,
  IonCardTitle,
  IonCardHeader,
  IonCardSubtitle,
  IonCol,
  IonRow,
  IonIcon,
  IonText,
} from "@ionic/vue";

const props = defineProps({
  color: {
    type: String,
    default: "primary",
  },
  border: {
    type: Boolean,
    default: false,
  },
  background: {
    type: Boolean,
    default: false,
  },
  icon: {
    type: String,
    default: "",
  },
  title: {
    type: String,
    default: "",
  },
  subTitle: {
    type: String,
    default: "",
  },
  content: {
    type: String,
    default: "",
  },
});

// vars
const colorF = ref("");
const colorShade = ref("");
const borderCardColor = ref("transparent");
// end vars

// life
onMounted(() => {
  updateColors(props.color, props.border);
});

watch(
  () => props,
  (newValue) => {
    updateColors(newValue.color, newValue.border);
  },
  { deep: true },
);
// end life

// functions
function updateColors(colorName: string, useBorder: boolean) {
  colorF.value = getComputedStyle(document.documentElement).getPropertyValue(
    `--ion-color-${colorName}`,
  );
  colorShade.value = getComputedStyle(
    document.documentElement,
  ).getPropertyValue(`--ion-color-${colorName}-shade`);

  if (useBorder) {
    borderCardColor.value = colorShade.value;
  } else {
    borderCardColor.value = "transparent";
  }
}
</script>

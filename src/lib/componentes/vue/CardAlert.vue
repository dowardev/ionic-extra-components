<template>
  <ion-card
    class="ion-padding no-shadow"
    :style="{ border: '1px solid ' + borderColor, 'background-color': tint }"
  >
    <ion-row>
      <ion-col>
        <div style="display: flex">
          <div style="display: flex; align-items: center">
            <div
              style="
                border-radius: 50%;
                display: flex;
                justify-content: center;
                width: 52px;
                height: 50px;
                align-items: center;
              "
              :style="{
                'background-color': iconContainerColor,
                color: iconColor,
              }"
              class="ion-padding"
            >
              <slot name="icon"></slot>
            </div>
          </div>

          <div>
            <ion-card-header>
              <ion-card-title :style="{ color: text.title }">
                <slot name="title"></slot>
              </ion-card-title>

              <ion-card-subtitle :style="{ color: text.subtitle }">
                <slot name="sub-title"></slot>
              </ion-card-subtitle>
            </ion-card-header>
          </div>
        </div>
      </ion-col>
    </ion-row>

    <ion-row>
      <ion-col size="11">
        <ion-card-content>
          <div :style="{ color: text.content }">
            <slot name="content"></slot>
          </div>
        </ion-card-content>
      </ion-col>
    </ion-row>
  </ion-card>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from "vue";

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
});

// vars
const colorF = ref("");
const borderColor = ref("transparent");
const tint = ref("");
const iconContainerColor = ref("");
const iconColor = ref("");
const text = reactive({ title: "", subtitle: "", content: "" });
// end vars

// life
onMounted(() => {
  updateColors(props.color, props.background, props.border);
});

watch(
  () => props,
  (newValue) => {
    updateColors(newValue.color, newValue.background, newValue.border);
  },
  { deep: true },
);
// end life

// functions
function updateColors(
  colorName: string,
  useBackground: boolean,
  useBorder: boolean,
) {
  colorF.value = getComputedStyle(document.documentElement).getPropertyValue(
    `--ion-color-${colorName}`,
  );
  iconContainerColor.value = colorF.value;
  iconColor.value = "white";

  const r = parseInt(colorF.value.slice(1, 3), 16);
  const g = parseInt(colorF.value.slice(3, 5), 16);
  const b = parseInt(colorF.value.slice(5, 7), 16);

  if (useBackground) {
    tint.value = getComputedStyle(document.documentElement).getPropertyValue(
      `--ion-color-${colorName}-tint`,
    );
    iconContainerColor.value = "white";
    iconColor.value = colorF.value;
    text.title = text.subtitle = text.content = "white";
  } else {
    tint.value = "";
    text.title = text.subtitle = text.content = "";
  }

  if (useBorder && !useBackground) {
    borderColor.value = `rgba(${r}, ${g}, ${b}, 1)`;
  } else {
    borderColor.value = "transparent";
  }
}
</script>

<style scoped>
ion-card {
  box-shadow: none;
}
</style>

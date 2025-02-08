<template>
  <ion-card
    class="ion-padding no-shadow"
    style="border: 1px solid red"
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
              class="ion-pading"
            >
              <slot name="icon"></slot>
            </div>
          </div>

          <div>
            <ion-card-header>
              <ion-card-title :style="{ color: text.title }">
                <slot name="title"></slot>
              </ion-card-title>

              <ion-card-subtitle :style="{ color: text.title }">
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
          <div :style="{ color: text.title }">
            <slot name="content"></slot>
          </div>
        </ion-card-content>
      </ion-col>
    </ion-row>
  </ion-card>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from "vue";

// props component
const props = defineProps({
  color: {
    type: String,
    required: false,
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
  colorF.value = getComputedStyle(document.documentElement).getPropertyValue(
    `--ion-color-${props.color}`,
  );
  iconContainerColor.value = colorF.value;
  iconColor.value = "white";

  const r = parseInt(colorF.value.slice(1, 3), 16);
  const g = parseInt(colorF.value.slice(3, 5), 16);
  const b = parseInt(colorF.value.slice(5, 7), 16);

  if (props.background) {
    tint.value = getComputedStyle(document.documentElement).getPropertyValue(
      `--ion-color-${props.color}-tint`,
    );
    iconContainerColor.value = "white";
    iconColor.value = colorF.value;

    text.title = "white";
    text.subtitle = "white";
    text.content = "white";
  }

  if (props.border && props.background == false) {
    borderColor.value = `rgba(${r}, ${g}, ${b}, 1)`;
  }
});
watch(
  () => props,
  (newValue) => {
    console.log(newValue);
    colorF.value = "";
    borderColor.value = "transparent";
    tint.value = "";
    iconContainerColor.value = "";
    iconColor.value = "";
    text.title = "";
    text.subtitle = "";
    text.content = "";

    colorF.value = getComputedStyle(document.documentElement).getPropertyValue(
      `--ion-color-${newValue.color}`,
    );
    iconContainerColor.value = colorF.value;
    iconColor.value = "white";

    const r = parseInt(colorF.value.slice(1, 3), 16);
    const g = parseInt(colorF.value.slice(3, 5), 16);
    const b = parseInt(colorF.value.slice(5, 7), 16);

    if (newValue.background) {
      tint.value = getComputedStyle(document.documentElement).getPropertyValue(
        `--ion-color-${newValue.color}-tint`,
      );
      iconContainerColor.value = "white";
      iconColor.value = colorF.value;

      text.title = "white";
      text.subtitle = "white";
      text.content = "white";
    }

    if (newValue.border && newValue.background == false) {
      borderColor.value = `rgba(${r}, ${g}, ${b}, 1)`;
    }
  },
  { deep: true },
);
// end life
</script>

<style scoped>
ion-card {
  box-shadow: none;
}
</style>

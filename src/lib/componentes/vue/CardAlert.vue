<template>
  <ion-card
    class="ion-padding no-shadow"
    style="border: 1px solid red"
    :style="{ border: '1px solid ' + colorFRGBA, 'background-color': tint }"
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
              <ion-card-title :style="{ color: textColor }">
                <slot name="title"></slot>
              </ion-card-title>

              <ion-card-subtitle :style="{ color: textColor }">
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
          <p>
            <ion-text :style="{ color: textColor }">
              <slot name="content"></slot>
            </ion-text>
          </p>
        </ion-card-content>
      </ion-col>
    </ion-row>
  </ion-card>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";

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
const colorF = ref("");
const colorFRGBA = ref("transparent");
const tint = ref("");
const textColor = ref("");
const iconContainerColor = ref("");
const iconColor = ref("");

onMounted(() => {
  colorF.value = getComputedStyle(document.documentElement).getPropertyValue(
    `--ion-color-${props.color}`,
  );
  textColor.value = colorF.value;
  iconContainerColor.value = colorF.value;
  iconColor.value = "white";

  const r = parseInt(colorF.value.slice(1, 3), 16);
  const g = parseInt(colorF.value.slice(3, 5), 16);
  const b = parseInt(colorF.value.slice(5, 7), 16);

  if (props.background) {
    tint.value = getComputedStyle(document.documentElement).getPropertyValue(
      `--ion-color-${props.color}-tint`,
    );
    textColor.value = getComputedStyle(
      document.documentElement,
    ).getPropertyValue("--ion-text-color");
    iconContainerColor.value = "white";
    iconColor.value = colorF.value;
  }

  if (props.border && props.background == false) {
    colorFRGBA.value = `rgba(${r}, ${g}, ${b}, 1)`;
  }
});
</script>

<style scoped>
ion-card {
  box-shadow: none;
}
</style>

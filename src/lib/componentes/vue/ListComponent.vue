<template>
  <ion-row>
    <ion-col size="10">
      <ion-input
        fill="solid"
        :mode="props.input.mode"
        :placeholder="props.input.placeholder"
        :value="inputValue"
        @keyup.enter="insertElement($event.target.value)"
        @ion-input="inputValue = $event.target.value"
      >
      </ion-input>
    </ion-col>

    <ion-col size="2" style="display: flex; align-items: center">
      <ion-button
        :disabled="inputValue == ''"
        :fill="props.button.fill"
        :color="props.button.color"
        @click="insertElement(inputValue)"
      >
        <span v-if="props.button.icon?.position == 'start'">
          <div v-if="props.button.icon.type == 'icon'">
            <ion-icon
              :slot="props.button.text != '' ? 'icon-only' : ''"
              :icon="props.button.icon.path"
            ></ion-icon>
          </div>

          <div v-if="props.button.icon.type == 'image'">
            <img :src="props.button.icon.path" alt="" />
          </div>
        </span>

        <span v-if="props.button.text">{{ props.button.text }}</span>

        <span v-if="props.button.icon?.position == 'end'">
          <div v-if="props.button.icon.type == 'icon'">
            <ion-icon
              :slot="props.button.text != '' ? 'icon-only' : ''"
              :icon="props.button.icon.path"
            ></ion-icon>
          </div>

          <div v-if="props.button.icon.type == 'image'">
            <img :src="props.button.icon.path" alt="" />
          </div>
        </span>
      </ion-button>
    </ion-col>
  </ion-row>

  <ion-row>
    <ion-col>
      <div v-for="(element, elementIndex) in elements" :key="elementIndex">
        <ion-item
          v-if="elementEditIndex != elementIndex"
          @mouseover="elementSelected = elementIndex"
          @mouseleave="elementSelected = -1"
        >
          <ion-label>{{ element }}</ion-label>

          <div>
            <ion-button
              v-if="elementSelected == elementIndex"
              slot="end"
              fill="clear"
              @click="
                elementEditIndex = elementIndex;
                elementEditValue = element;
              "
            >
              <ion-icon :icon="createOutline"></ion-icon>
            </ion-button>

            <ion-button
              v-if="elementSelected == elementIndex"
              slot="end"
              fill="clear"
              @click="deleteElement(elementIndex)"
            >
              <ion-icon color="danger" :icon="closeOutline"></ion-icon>
            </ion-button>
          </div>
        </ion-item>

        <div v-else>
          <ion-item>
            <ion-input
              fill="clear"
              label-placement="floating"
              label="Editar elemento"
              :value="elementEditValue"
              @ion-input="elementEditValue = $event.target.value"
            ></ion-input>

            <ion-button
              slot="end"
              fill="clear"
              :disabled="elementEditValue == ''"
              @click="
                updateElement({ elementIndex, value: elementEditValue });
                elementEditIndex = -1;
              "
            >
              <ion-icon :icon="saveOutline"></ion-icon>
            </ion-button>

            <ion-button slot="end" fill="clear" @click="elementEditIndex = -1">
              <ion-icon :icon="closeOutline"></ion-icon>
            </ion-button>
          </ion-item>
        </div>
      </div>
    </ion-col>
  </ion-row>
</template>

<script setup lang="ts">
import { isPlatform } from "@ionic/vue";
import { closeOutline, createOutline, saveOutline } from "ionicons/icons";
import { watch } from "vue";
import { useElementList } from "../../composables/useElementList";

// component props
const props = withDefaults(
  defineProps<{
    input?: {
      placeholder?: string;
      mode?: "ios" | "md";
    };
    button: {
      text?: string;
      icon?: {
        path: string;
        position: "start" | "end";
        type: "icon" | "image";
      };
      fill?: "clear" | "outline" | "solid" | "default";
      color?:
        | "danger"
        | "primary"
        | "secondary"
        | "tertiary"
        | "success"
        | "warning"
        | "light"
        | "medium"
        | "dark";
    };
    elements?: string[];
  }>(),
  {
    input: () => ({
      placeholder: "Inserte texto",
      mode: isPlatform("ios") ? "ios" : "md",
    }),
    button: () => ({
      text: "Agregar",
      icon: {
        path: "",
        position: "start",
        type: "icon",
      },
      fill: "solid",
      color: "primary",
    }),
    elements: () => [],
  },
);
const emit = defineEmits(["change"]);
// end component props

const {
  elements,
  inputValue,
  elementSelected,
  elementEditIndex,
  elementEditValue,
  insertElement,
  deleteElement,
  getElements,
} = useElementList<string>({
  elements: props.elements,
  emit,
  createItem: (value: string) => value,
});

defineExpose({ getElements });

watch(
  () => props.elements,
  (newElements) => {
    if (newElements) {
      elements.value = [...newElements];
    }
  },
);

function updateElement(params: { elementIndex: number; value: string }) {
  const { elementIndex, value } = params;
  elements.value[elementIndex] = value;
}

// end functions
</script>

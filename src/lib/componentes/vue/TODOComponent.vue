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
          button
          @mouseover="elementSelected = elementIndex"
          @mouseleave="elementSelected = -1"
          @click="element.checked = !element.checked"
        >
          <ion-checkbox
            slot="start"
            :checked="element.checked"
            @ion-change="element.checked = !element.checked"
          ></ion-checkbox>

          <ion-label :class="{ completed: element.checked }">{{
            element.value
          }}</ion-label>

          <div>
            <ion-button
              v-if="elementSelected == elementIndex"
              slot="end"
              fill="clear"
              @click="
                elementEditIndex = elementIndex;
                elementEditValue = element.value;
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
import { isPlatform, IonCheckbox } from "@ionic/vue";
import { closeOutline, createOutline, saveOutline } from "ionicons/icons";
import { watch } from "vue";
import { useElementList } from "../../composables/useElementList";

interface TodoItem {
  checked: boolean;
  value: string;
  originalIndex: number;
}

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
    elements?: { checked: boolean; value: string }[];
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

let nextOriginalIndex = 0;

const mappedElements = props.elements?.map((el, i) => {
  const item: TodoItem = { ...el, originalIndex: i };
  return item;
});
nextOriginalIndex = mappedElements && mappedElements.length > 0
  ? Math.max(...mappedElements.map((e) => e.originalIndex)) + 1
  : 0;

const {
  elements,
  inputValue,
  elementSelected,
  elementEditIndex,
  elementEditValue,
  insertElement,
  deleteElement,
  getElements,
} = useElementList<TodoItem>({
  elements: mappedElements,
  emit,
  createItem: (value: string) => {
    const item: TodoItem = {
      checked: false,
      value,
      originalIndex: nextOriginalIndex,
    };
    nextOriginalIndex++;
    return item;
  },
  onBeforeEmit: reorderElements,
});

defineExpose({ getElements });

watch(
  () => props.elements,
  (newElements) => {
    const mapped =
      newElements?.map((el, i) => {
        const item: TodoItem = { ...el, originalIndex: i };
        return item;
      }) || [];
    nextOriginalIndex =
      mapped.length > 0
        ? Math.max(...mapped.map((e) => e.originalIndex)) + 1
        : 0;
    elements.value = mapped;
  },
  { immediate: true },
);

function updateElement(params: { elementIndex: number; value: string }) {
  const { elementIndex, value } = params;
  elements.value[elementIndex].value = value;
}

function reorderElements() {
  elements.value.sort((a, b) => {
    if (a.checked === b.checked) {
      return a.originalIndex - b.originalIndex;
    }
    return a.checked ? 1 : -1;
  });
}

// end functions
</script>

<style scoped>
.completed {
  text-decoration: line-through;
}
</style>

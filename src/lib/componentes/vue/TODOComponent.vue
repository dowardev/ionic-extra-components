<template>
  <ion-row>
    <ion-col size="12" size-md="10">
      <ion-item>
        <ion-label position="floating">{{ props.input.label || 'Nueva tarea' }}</ion-label>
        <ion-input
          fill="solid"
          :mode="props.input.mode"
          :placeholder="props.input.placeholder"
          :value="inputValue"
          autocomplete="off"
          spellcheck="false"
          @keyup.enter="insertElement($event.target.value)"
          @ion-input="inputValue = $event.target.value"
        >
        </ion-input>
      </ion-item>
    </ion-col>

    <ion-col size="12" size-md="2" style="display: flex; align-items: center">
      <ion-button
        :disabled="inputValue == ''"
        :fill="props.button.fill"
        :color="props.button.color"
        :aria-label="'Agregar ' + (props.button.text || 'tarea')"
        @click="insertElement(inputValue)"
      >
        <span v-if="props.button.icon?.position == 'start'">
          <div v-if="props.button.icon.type == 'icon'">
            <ion-icon
              :slot="props.button.text != '' ? 'icon-only' : ''"
              :icon="props.button.icon.path"
              aria-hidden="true"
            ></ion-icon>
          </div>

          <div v-if="props.button.icon.type == 'image'">
            <img :src="props.button.icon.path" alt="" aria-hidden="true" />
          </div>
        </span>

        <span v-if="props.button.text">{{ props.button.text }}</span>

        <span v-if="props.button.icon?.position == 'end'">
          <div v-if="props.button.icon.type == 'icon'">
            <ion-icon
              :slot="props.button.text != '' ? 'icon-only' : ''"
              :icon="props.button.icon.path"
              aria-hidden="true"
            ></ion-icon>
          </div>

          <div v-if="props.button.icon.type == 'image'">
            <img :src="props.button.icon.path" alt="" aria-hidden="true" />
          </div>
        </span>
      </ion-button>
    </ion-col>
  </ion-row>

  <ion-row>
    <ion-col>
      <div v-for="(element, elementIndex) in elements" :key="itemKeys[elementIndex]">
        <ion-item
          v-if="elementEditIndex != elementIndex"
          button
          @click="elementEditIndex === elementIndex ? null : toggleChecked(elementIndex)"
          @keydown.enter="elementEditIndex === elementIndex ? null : toggleChecked(elementIndex)"
          @keydown.space.prevent="elementEditIndex === elementIndex ? null : toggleChecked(elementIndex)"
        >
          <ion-checkbox
            slot="start"
            :checked="element.checked"
            :aria-label="'Marcar ' + element.value + ' como ' + (element.checked ? 'pendiente' : 'completada')"
            @ion-change="toggleChecked(elementIndex)"
            @click.stop
          ></ion-checkbox>

          <ion-label :class="{ completed: element.checked }">{{
            element.value
          }}</ion-label>

          <div v-if="showActions[elementIndex]" class="item-actions">
            <ion-button
              slot="end"
              fill="clear"
              aria-label="Editar tarea"
              @click.stop="
                elementEditIndex = elementIndex;
                elementEditValue = element.value;
              "
            >
              <ion-icon :icon="createOutline" aria-hidden="true"></ion-icon>
            </ion-button>

            <ion-button
              slot="end"
              fill="clear"
              color="danger"
              aria-label="Eliminar tarea"
              @click.stop="deleteElement(elementIndex)"
            >
              <ion-icon color="danger" :icon="closeOutline" aria-hidden="true"></ion-icon>
            </ion-button>
          </div>

          <ion-button
            slot="end"
            fill="clear"
            aria-label="Acciones"
            @click.stop="toggleActions(elementIndex)"
          >
            <ion-icon :icon="ellipsisHorizontal" aria-hidden="true"></ion-icon>
          </ion-button>
        </ion-item>

        <div v-else>
          <ion-item>
            <ion-input
              fill="clear"
              label-placement="floating"
              label="Editar tarea"
              :value="elementEditValue"
              @ion-input="elementEditValue = $event.target.value"
            ></ion-input>

            <ion-button
              slot="end"
              fill="clear"
              :disabled="elementEditValue == ''"
              aria-label="Guardar edición"
              @click="
                updateElement({ elementIndex, value: elementEditValue });
                elementEditIndex = -1;
              "
            >
              <ion-icon :icon="saveOutline" aria-hidden="true"></ion-icon>
            </ion-button>

            <ion-button slot="end" fill="clear" aria-label="Cancelar edición" @click="elementEditIndex = -1">
              <ion-icon :icon="closeOutline" aria-hidden="true"></ion-icon>
            </ion-button>
          </ion-item>
        </div>
      </div>
    </ion-col>
  </ion-row>
</template>

<script setup lang="ts">
import { isPlatform, IonCheckbox } from "@ionic/vue";
import { closeOutline, createOutline, ellipsisHorizontal, saveOutline } from "ionicons/icons";
import { ref, watch } from "vue";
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
      label?: string;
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
      label: "",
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

const showActions = ref<Record<number, boolean>>({});

function toggleActions(index: number) {
  showActions.value[index] = !showActions.value[index];
}

function toggleChecked(index: number) {
  elements.value[index].checked = !elements.value[index].checked;
}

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
  elementEditIndex,
  elementEditValue,
  itemKeys,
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

.item-actions {
  display: flex;
  gap: 4px;
}
</style>

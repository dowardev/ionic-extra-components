<template>
  <ion-row>
    <ion-col size="12" size-md="10">
      <ion-item>
        <ion-input
          label-placement="floating"
          :label="props.input.label || 'Nuevo elemento'"
          :fill="props.input.fill"
          :mode="props.input.mode"
          :placeholder="props.input.placeholder"
          :value="inputValue"
          :spellcheck="false"
          @keyup.enter="insertElement(($event.target as any).value)"
          @ion-input="inputValue = ($event as any).target.value"
        >
        </ion-input>
      </ion-item>
    </ion-col>

    <ion-col size="12" size-md="2" style="display: flex; align-items: center">
      <ion-button
        :disabled="inputValue == ''"
        :fill="props.button.fill"
        :color="props.button.color"
        :aria-label="'Agregar ' + (props.button.text || 'elemento')"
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
          @click="props.mode === 'todo' ? toggleChecked(elementIndex) : toggleActions(elementIndex)"
          @keydown.enter="props.mode === 'todo' ? toggleChecked(elementIndex) : toggleActions(elementIndex)"
          @keydown.space.prevent="props.mode === 'todo' ? toggleChecked(elementIndex) : toggleActions(elementIndex)"
        >
          <ion-checkbox
            v-if="props.mode === 'todo'"
            slot="start"
            :checked="elChecked(element)"
            :aria-label="'Marcar ' + elValue(element) + ' como ' + (elChecked(element) ? 'pendiente' : 'completada')"
            @ion-change="toggleChecked(elementIndex)"
            @click.stop
          ></ion-checkbox>

          <ion-label :class="{ completed: props.mode === 'todo' && elChecked(element) }">
            {{ elValue(element) }}
          </ion-label>

          <div v-show="showActions[elementIndex]" class="item-actions">
            <ion-button
              slot="end"
              fill="clear"
              :aria-label="'Editar ' + (props.mode === 'todo' ? 'tarea' : 'elemento')"
              @click.stop="
                elementEditIndex = elementIndex;
                elementEditValue = elValue(element);
                toggleActions(elementIndex);
              "
            >
              <ion-icon :icon="createOutline" aria-hidden="true"></ion-icon>
            </ion-button>

            <ion-button
              slot="end"
              fill="clear"
              color="danger"
              :aria-label="'Eliminar ' + (props.mode === 'todo' ? 'tarea' : 'elemento')"
              @click.stop="
                deleteElement(elementIndex);
                toggleActions(elementIndex);
              "
            >
              <ion-icon color="danger" :icon="closeOutline" aria-hidden="true"></ion-icon>
            </ion-button>
          </div>

          <ion-button
            v-if="props.mode === 'todo' && isMobile"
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
              fill="outline"
              label-placement="floating"
              label="Editar elemento"
              :value="elementEditValue"
              @ion-input="elementEditValue = ($event as any).target.value"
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
import {
  isPlatform,
  IonRow,
  IonCol,
  IonItem,
  IonInput,
  IonButton,
  IonIcon,
  IonLabel,
  IonCheckbox,
} from "@ionic/vue";
import { closeOutline, createOutline, ellipsisHorizontal, saveOutline } from "ionicons/icons";
import { ref, watch } from "vue";
import { useElementList } from "../../composables/useElementList";

interface TodoItem {
  checked: boolean;
  value: string;
  originalIndex: number;
}

type ListElement = string | { checked: boolean; value: string };
type InternalElement = string | TodoItem;

const props = withDefaults(
  defineProps<{
    mode?: "list" | "todo";
    input?: {
      fill?: "solid" | "outline";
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
    elements?: ListElement[];
  }>(),
  {
    mode: "list",
    input: () => ({
      fill: "solid",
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

const showActions = ref<Record<number, boolean>>({});

function toggleActions(index: number) {
  showActions.value[index] = !showActions.value[index];
}

function elValue(element: InternalElement): string {
  if (typeof element === "object") {
    return element.value;
  }
  return element;
}

function elChecked(element: InternalElement): boolean {
  if (typeof element === "object") {
    return element.checked;
  }
  return false;
}

const isTodo = () => props.mode === "todo";
const isMobile = isPlatform('capacitor') || isPlatform('mobile');

let nextOriginalIndex = 0;

const mappedElements: InternalElement[] =
  props.elements?.map((el, i) => {
    if (isTodo()) {
      const todo = el as { checked: boolean; value: string };
      const item: TodoItem = { checked: todo.checked, value: todo.value, originalIndex: i };
      return item;
    }
    return el as string;
  }) ?? [];

nextOriginalIndex =
  mappedElements.length > 0
    ? Math.max(...mappedElements.map((e) => (typeof e === "object" ? (e as TodoItem).originalIndex : 0))) + 1
    : 0;

// eslint-disable-next-line vue/no-dupe-keys -- elements is both a prop name and the composable return value (used pervasively in template + logic)
const {
  elements,
  inputValue,
  elementEditIndex,
  elementEditValue,
  itemKeys,
  insertElement,
  deleteElement,
  getElements,
} = useElementList<InternalElement>({
  elements: mappedElements,
  emit,
  createItem: (value: string) => {
    if (isTodo()) {
      const item: TodoItem = { checked: false, value, originalIndex: nextOriginalIndex };
      nextOriginalIndex++;
      return item;
    }
    return value;
  },
  onBeforeEmit: reorderElements,
});

defineExpose({ getElements });

watch(
  () => props.elements,
  (newElements) => {
    if (isTodo()) {
      const mapped: InternalElement[] =
        newElements?.map((el, i) => {
          const todo = el as { checked: boolean; value: string };
          const item: TodoItem = { checked: todo.checked, value: todo.value, originalIndex: i };
          return item;
        }) ?? [];
      nextOriginalIndex = mapped.length > 0 ? Math.max(...mapped.map((e) => (e as TodoItem).originalIndex)) + 1 : 0;
      elements.value = mapped;
    } else {
      if (newElements) {
        elements.value = newElements.map((el) => (typeof el === "string" ? el : el.value));
      }
    }
  },
  { immediate: false },
);

function toggleChecked(index: number) {
  const element = elements.value[index];
  if (typeof element === "object") {
    element.checked = !element.checked;
  }
}

function updateElement(params: { elementIndex: number; value: string }) {
  const { elementIndex, value } = params;
  const element = elements.value[elementIndex];
  if (typeof element === "object") {
    element.value = value;
  } else {
    elements.value[elementIndex] = value;
  }
}

function reorderElements() {
  if (!isTodo()) return;
  (elements.value as TodoItem[]).sort((a, b) => {
    if (a.checked === b.checked) {
      return a.originalIndex - b.originalIndex;
    }
    return a.checked ? 1 : -1;
  });
}
</script>

<style scoped>
.completed {
  text-decoration: line-through;
}

.item-actions {
  display: flex;
  gap: 4px;
}

@media (hover: hover) and (pointer: fine) {
  .item-actions {
    display: flex !important;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.15s ease;
  }

  ion-item:hover .item-actions {
    opacity: 1;
    visibility: visible;
  }
}
</style>

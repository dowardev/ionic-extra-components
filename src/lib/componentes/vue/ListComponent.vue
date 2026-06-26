<template>
  <ion-row>
    <ion-col size="12" size-md="10">
      <ion-item>
        <ion-label position="floating">{{ props.input.label || 'Nuevo elemento' }}</ion-label>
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
          @click="toggleActions(elementIndex)"
          @keydown.enter="toggleActions(elementIndex)"
          @keydown.space.prevent="toggleActions(elementIndex)"
        >
          <ion-label>{{ element }}</ion-label>

          <div v-if="showActions[elementIndex]" class="item-actions">
            <ion-button
              slot="end"
              fill="clear"
              aria-label="Editar elemento"
              @click.stop="
                elementEditIndex = elementIndex;
                elementEditValue = element;
              "
            >
              <ion-icon :icon="createOutline" aria-hidden="true"></ion-icon>
            </ion-button>

            <ion-button
              slot="end"
              fill="clear"
              color="danger"
              aria-label="Eliminar elemento"
              @click.stop="deleteElement(elementIndex)"
            >
              <ion-icon color="danger" :icon="closeOutline" aria-hidden="true"></ion-icon>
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
import { isPlatform } from "@ionic/vue";
import { closeOutline, createOutline, saveOutline } from "ionicons/icons";
import { ref, watch } from "vue";
import { useElementList } from "../../composables/useElementList";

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
    elements?: string[];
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
// end component props

const {
  elements,
  inputValue,
  elementEditIndex,
  elementEditValue,
  itemKeys,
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

<style scoped>
.item-actions {
  display: flex;
  gap: 4px;
}
</style>

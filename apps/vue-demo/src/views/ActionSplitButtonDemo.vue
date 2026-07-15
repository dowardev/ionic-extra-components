<template>
  <ComponentDemo
    component-name="ActionSplitButton"
    :props-doc="propsDoc"
    :example-code="exampleCode"
  >
    <template #controls>
      <ion-grid>
        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Label</ion-label>
              <ion-input v-model="props.label" placeholder="Texto del botón" />
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Icon (principal)</ion-label>
              <ion-input v-model="props.icon" placeholder="add-outline" />
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Color</ion-label>
              <ion-select v-model="props.color" :interface="selectInterface">
                <ion-select-option v-for="c in colors" :key="c" :value="c">{{ c }}</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Fill (principal)</ion-label>
              <ion-select v-model="props.fill" :interface="selectInterface">
                <ion-select-option value="solid">Solid</ion-select-option>
                <ion-select-option value="outline">Outline</ion-select-option>
                <ion-select-option value="clear">Clear</ion-select-option>
                <ion-select-option value="default">Default</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Fill (secundario)</ion-label>
              <ion-select v-model="props.fillSecondary" :interface="selectInterface">
                <ion-select-option value="solid">Solid</ion-select-option>
                <ion-select-option value="outline">Outline</ion-select-option>
                <ion-select-option value="clear">Clear</ion-select-option>
                <ion-select-option value="default">Default</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Icon (secundario)</ion-label>
              <ion-input v-model="props.iconSecondary" placeholder="chevron-down-outline" />
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="4">
            <ion-item>
              <ion-label position="stacked">Size</ion-label>
              <ion-select v-model="props.size" :interface="selectInterface">
                <ion-select-option value="default">Default</ion-select-option>
                <ion-select-option value="small">Small</ion-select-option>
                <ion-select-option value="large">Large</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="4">
            <ion-item>
              <ion-label position="stacked">Mode</ion-label>
              <ion-select v-model="props.mode" :interface="selectInterface">
                <ion-select-option value="md">MD (Material)</ion-select-option>
                <ion-select-option value="ios">iOS</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="4">
            <ion-item>
              <ion-toggle v-model="props.disabled" checked-color="danger">
                <ion-label>Disabled</ion-label>
              </ion-toggle>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-item>
          <ion-label position="stacked">Contenido Popover (HTML)</ion-label>
          <ion-textarea v-model="popoverContent" :rows="4" placeholder="<ion-list><ion-item button>Opción</ion-item></ion-list>" />
        </ion-item>
      </ion-grid>
    </template>

    <template #preview>
      <ActionSplitButton
        :label="props.label"
        :color="props.color"
        :fill="props.fill"
        :fill-secondary="props.fillSecondary"
        :disabled="props.disabled"
        :size="props.size"
        :mode="props.mode"
        :icon="props.icon || undefined"
        :icon-secondary="props.iconSecondary || undefined"
        @click="onClick"
        @popoverDidPresent="onPopoverPresent"
        @popoverDidDismiss="onPopoverDismiss"
      >
        <template #popover-content>
          <div v-html="popoverContent" />
        </template>
      </ActionSplitButton>
    </template>
  </ComponentDemo>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import {
  IonGrid,
  IonRow,
  IonCol,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonToggle,
  IonTextarea,
} from '@ionic/vue'
import { ActionSplitButton } from '@dowar/ionic-extra-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import { useSelectInterface } from '@/composables/useSelectInterface'

const { selectInterface } = useSelectInterface()
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark']

const props = reactive({
  label: 'Acción Principal',
  color: 'primary' as const,
  fill: 'solid' as const,
  fillSecondary: 'solid' as const,
  disabled: false,
  size: 'default' as const,
  mode: 'md' as const,
  icon: 'add-outline' as string | undefined,
  iconSecondary: 'chevron-down-outline' as string | undefined,
})

const popoverContent = ref(`<ion-list>
  <ion-item button>Opción 1</ion-item>
  <ion-item button>Opción 2</ion-item>
  <ion-item button color="danger">Eliminar</ion-item>
</ion-list>`)

const propsDoc = [
  { name: 'label', type: 'string', description: 'Texto del botón principal', default: "''" },
  { name: 'color', type: 'IonicColor', description: 'Color Ionic para ambos botones', default: "'primary'" },
  { name: 'fill', type: "'solid' | 'outline' | 'clear' | 'default'", description: 'Estilo de relleno del botón principal', default: "'solid'" },
  { name: 'fillSecondary', type: "'solid' | 'outline' | 'clear' | 'default'", description: 'Estilo de relleno del botón secundario', default: "'solid'" },
  { name: 'disabled', type: 'boolean', description: 'Deshabilita ambos botones', default: 'false' },
  { name: 'size', type: "'default' | 'small' | 'large'", description: 'Tamaño de los botones', default: "'default'" },
  { name: 'mode', type: "'md' | 'ios'", description: 'Modo de renderizado Ionic', default: "'md'" },
  { name: 'icon', type: 'string', description: 'Icono ionicons para botón principal (slot start)', default: 'undefined' },
  { name: 'iconSecondary', type: 'string | object', description: 'Icono para el botón secundario del popover', default: 'chevronDownOutline' },
]

const exampleCode = `<template>
  <ActionSplitButton
    label="Guardar"
    color="success"
    fill="solid"
    fill-secondary="outline"
    icon="save-outline"
    @click="handleSave"
  >
    <template #popover-content>
      <ion-list>
        <ion-item button>Guardar como...</ion-item>
        <ion-item button>Exportar</ion-item>
        <ion-item button color="danger">Eliminar</ion-item>
      </ion-list>
    </template>
  </ActionSplitButton>
</template>

<script setup lang="ts">
import { ActionSplitButton } from '@dowar/ionic-extra-vue'

function handleSave(event: MouseEvent) {
  console.log('Guardado!', event)
}
<\/script>`

function onClick(event: MouseEvent) {
  console.log('click event:', event)
}

function onPopoverPresent() {
  console.log('popoverDidPresent')
}

function onPopoverDismiss() {
  console.log('popoverDidDismiss')
}
</script>

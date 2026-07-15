<template>
  <ComponentDemo
    component-name="ListComponent"
    :props-doc="propsDoc"
    :example-code="exampleCode"
  >
    <template #controls>
      <ion-grid>
        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Mode</ion-label>
              <ion-select v-model="props.mode" :interface="selectInterface">
                <ion-select-option value="list">Lista Simple</ion-select-option>
                <ion-select-option value="todo">Todo (con checkbox)</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Input Label</ion-label>
              <ion-input v-model="inputConfig.label" placeholder="Nuevo elemento" />
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Input Placeholder</ion-label>
              <ion-input v-model="inputConfig.placeholder" placeholder="Inserte texto" />
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Input Fill</ion-label>
              <ion-select v-model="inputConfig.fill" :interface="selectInterface">
                <ion-select-option value="solid">Solid</ion-select-option>
                <ion-select-option value="outline">Outline</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Input Mode</ion-label>
              <ion-select v-model="inputConfig.mode" :interface="selectInterface">
                <ion-select-option value="md">MD</ion-select-option>
                <ion-select-option value="ios">iOS</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Button Text</ion-label>
              <ion-input v-model="buttonConfig.text" placeholder="Agregar" />
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Button Color</ion-label>
              <ion-select v-model="buttonConfig.color" :interface="selectInterface">
                <ion-select-option v-for="c in colors" :key="c" :value="c">{{ c }}</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Button Fill</ion-label>
              <ion-select v-model="buttonConfig.fill" :interface="selectInterface">
                <ion-select-option value="solid">Solid</ion-select-option>
                <ion-select-option value="outline">Outline</ion-select-option>
                <ion-select-option value="clear">Clear</ion-select-option>
                <ion-select-option value="default">Default</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Button Icon Path</ion-label>
              <ion-input v-model="buttonConfig.icon.path" placeholder="add-outline" />
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Button Icon Position</ion-label>
              <ion-select v-model="buttonConfig.icon.position" :interface="selectInterface">
                <ion-select-option value="start">Start</ion-select-option>
                <ion-select-option value="end">End</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Button Icon Type</ion-label>
              <ion-select v-model="buttonConfig.icon.type" :interface="selectInterface">
                <ion-select-option value="icon">Icon (ionicons)</ion-select-option>
                <ion-select-option value="image">Image (URL)</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-item>
          <ion-label position="stacked">Elementos Iniciales (JSON array)</ion-label>
          <ion-textarea v-model="elementsJson" :rows="4" />
        </ion-item>
      </ion-grid>
    </template>

    <template #preview>
      <ListComponent
        :mode="props.mode"
        :input="inputConfig"
        :button="buttonConfig"
        :elements="parsedElements"
        @change="onChange"
      />
    </template>
  </ComponentDemo>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import {
  IonGrid,
  IonRow,
  IonCol,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonTextarea,
} from '@ionic/vue'
import { ListComponent } from '@dowar/ionic-extra-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import { useSelectInterface } from '@/composables/useSelectInterface'

const { selectInterface } = useSelectInterface()
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark']

const props = reactive({
  mode: 'list' as 'list' | 'todo',
})

const inputConfig = reactive({
  label: 'Nuevo elemento',
  placeholder: 'Inserte texto',
  fill: 'solid' as 'solid' | 'outline',
  mode: 'md' as 'md' | 'ios',
})

const buttonConfig = reactive({
  text: 'Agregar',
  color: 'primary' as const,
  fill: 'solid' as 'solid' | 'outline' | 'clear' | 'default',
  icon: {
    path: 'add-outline',
    position: 'start' as 'start' | 'end',
    type: 'icon' as 'icon' | 'image',
  },
})

const elementsJson = ref('["Elemento 1", "Elemento 2", "Elemento 3"]')

const parsedElements = computed(() => {
  try {
    const parsed = JSON.parse(elementsJson.value)
    if (props.mode === 'todo' && Array.isArray(parsed)) {
      return parsed.map((el: any) => {
        if (typeof el === 'string') {
          return { checked: false, value: el }
        }
        return el
      })
    }
    return parsed
  } catch {
    return []
  }
})

const propsDoc = [
  { name: 'mode', type: "'list' | 'todo'", description: 'Modo de la lista: simple o con checkboxes todo', default: "'list'" },
  { name: 'input', type: '{ fill, label, placeholder, mode }', description: 'Configuración del input. fill: solid|outline', default: '{ fill: "solid" }' },
  { name: 'button', type: '{ text, icon, fill, color }', description: 'Configuración del botón. icon: { path, position, type }', default: '{ text: "Agregar" }' },
  { name: 'elements', type: 'string[] | TodoItem[]', description: 'Array inicial. En modo todo: { checked, value }[]', default: '[]' },
]

const exampleCode = `<template>
  <ListComponent
    mode="todo"
    :input="{ label: 'Nueva tarea', placeholder: 'Escribe aquí', fill: 'outline' }"
    :button="{ text: 'Agregar', color: 'success', icon: { path: 'add-outline', position: 'start', type: 'icon' } }"
    :elements="[{ checked: false, value: 'Aprender Vue' }, { checked: true, value: 'Aprender Ionic' }]"
    @change="onListChange"
  />
</template>

<script setup lang="ts">
import { ListComponent } from '@dowar/ionic-extra-vue'

function onListChange(elements: any[]) {
  console.log('Lista actualizada:', elements)
}
<\/script>`

function onChange(elements: any[]) {
  console.log('ListComponent change:', elements)
}
</script>

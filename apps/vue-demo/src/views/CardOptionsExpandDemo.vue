<template>
  <ComponentDemo
    component-name="CardOptionsExpand"
    :props-doc="propsDoc"
    :example-code="exampleCode"
  >
    <template #controls>
      <ion-grid>
        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-toggle v-model="props.expanded" checked-color="primary">
                <ion-label>Expanded (v-model)</ion-label>
              </ion-toggle>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Border Active</ion-label>
              <ion-toggle v-model="borderConfig.active" checked-color="success" />
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Border Type</ion-label>
              <ion-select v-model="borderConfig.type" :interface="selectInterface">
                <ion-select-option value="solid">Solid</ion-select-option>
                <ion-select-option value="animated">Animated (conic gradient)</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Border Color</ion-label>
              <ion-select v-model="borderConfig.color" :interface="selectInterface">
                <ion-select-option v-for="c in colors" :key="c" :value="c">{{ c }}</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-item>
          <ion-label position="stacked">Slot header (HTML)</ion-label>
          <ion-textarea v-model="headerSlot" :rows="3" />
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Slot content (HTML)</ion-label>
          <ion-textarea v-model="contentSlot" :rows="5" />
        </ion-item>
      </ion-grid>
    </template>

    <template #preview>
      <CardOptionsExpand
        :expanded="props.expanded"
        :border="borderConfig"
        @expanded-change="onExpandedChange"
      >
        <template #header>
          <div v-html="headerSlot" />
        </template>
        <template #content>
          <div v-html="contentSlot" class="ion-padding" />
        </template>
      </CardOptionsExpand>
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
  IonSelect,
  IonSelectOption,
  IonToggle,
  IonTextarea,
} from '@ionic/vue'
import { CardOptionsExpand } from '@dowar/ionic-extra-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import { useSelectInterface } from '@/composables/useSelectInterface'

const { selectInterface } = useSelectInterface()
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark']

const props = reactive({
  expanded: false,
})

const borderConfig = reactive({
  active: true,
  type: 'solid' as 'solid' | 'animated',
  color: 'primary' as const,
})

const headerSlot = ref(`<ion-card-header>
  <ion-card-title>Tarjeta Expandible</ion-card-title>
  <ion-card-subtitle>Haz clic o usa el toggle para expandir</ion-card-subtitle>
</ion-card-header>`)

const contentSlot = ref(`<ion-card-content>
  <p>Este es el contenido que se muestra cuando la tarjeta se expande.</p>
  <p>Puedes incluir cualquier contenido: formularios, listas, texto, etc.</p>
  <ion-list>
    <ion-item><ion-label>Opción 1</ion-label></ion-item>
    <ion-item><ion-label>Opción 2</ion-label></ion-item>
    <ion-item><ion-label>Opción 3</ion-label></ion-item>
  </ion-list>
</ion-card-content>`)

const propsDoc = [
  { name: 'expanded', type: 'boolean', description: 'Controla el estado expandido (soporta v-model)', default: 'false' },
  {
    name: 'border.active',
    type: 'boolean',
    description: 'Activa el borde decorativo alrededor de la tarjeta',
    default: 'false',
  },
  {
    name: 'border.type',
    type: "'solid' | 'animated'",
    description: "'solid': borde estático. 'animated': borde con conic-gradient animado",
    default: "'solid'",
  },
  { name: 'border.color', type: 'string', description: 'Color Ionic para el borde', default: "'primary'" },
]

const exampleCode = `<template>
  <CardOptionsExpand
    v-model:expanded="isExpanded"
    :border="{ active: true, type: 'animated', color: 'primary' }"
    @expanded-change="onExpandChange"
  >
    <template #header>
      <ion-card-header>
        <ion-card-title>Configuración Avanzada</ion-card-title>
        <ion-card-subtitle>Opciones adicionales</ion-card-subtitle>
      </ion-card-header>
    </template>
    <template #content>
      <ion-card-content>
        <ion-item><ion-label>Dark Mode</ion-label><ion-toggle slot="end" /></ion-item>
        <ion-item><ion-label>Notificaciones</ion-label><ion-toggle slot="end" /></ion-item>
      </ion-card-content>
    </template>
  </CardOptionsExpand>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CardOptionsExpand } from '@dowar/ionic-extra-vue'

const isExpanded = ref(false)

function onExpandChange(expanded: boolean) {
  console.log('Expandido:', expanded)
}
<\/script>`

function onExpandedChange(expanded: boolean) {
  console.log('CardOptionsExpand expanded-change:', expanded)
}
</script>

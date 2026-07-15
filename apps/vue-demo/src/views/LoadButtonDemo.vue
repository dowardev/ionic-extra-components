<template>
  <ComponentDemo
    component-name="LoadButton"
    :props-doc="propsDoc"
    :example-code="exampleCode"
  >
    <template #controls>
      <ion-grid>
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
              <ion-label position="stacked">Fill</ion-label>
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
              <ion-toggle v-model="props.shadow">
                <ion-label>Shadow</ion-label>
              </ion-toggle>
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

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-toggle v-model="status" checked-color="success">
                <ion-label>Status (expandido)</ion-label>
              </ion-toggle>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-item>
          <ion-label position="stacked">Slot icon-start (nombre del icono)</ion-label>
          <ion-input v-model="iconStart" placeholder="refresh-outline" />
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Slot message</ion-label>
          <ion-input v-model="messageSlot" placeholder="Mensaje cuando está expandido" />
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Slot icon-end (nombre del icono)</ion-label>
          <ion-input v-model="iconEnd" placeholder="checkmark-outline" />
        </ion-item>
      </ion-grid>
    </template>

    <template #preview>
      <LoadButton
        :color="props.color"
        :fill="props.fill"
        :mode="props.mode"
        :shadow="props.shadow"
        :disabled="props.disabled"
        :status="status"
        @click="onClick"
      >
        <template #icon-start>
          <ion-icon :icon="iconStart" v-if="iconStart" />
        </template>
        <template #message>{{ messageSlot }}</template>
        <template #icon-end>
          <ion-icon :icon="iconEnd" v-if="iconEnd" />
        </template>
      </LoadButton>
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
  IonInput,
  IonIcon,
} from '@ionic/vue'
import { LoadButton } from '@dowar/ionic-extra-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import { useSelectInterface } from '@/composables/useSelectInterface'

const { selectInterface } = useSelectInterface()
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark']

const props = reactive({
  color: 'primary' as const,
  fill: 'solid' as const,
  mode: 'md' as const,
  shadow: true,
  disabled: false,
})

const status = ref(false)
const iconStart = ref('refresh-outline')
const messageSlot = ref('Procesando...')
const iconEnd = ref('')

const propsDoc = [
  { name: 'color', type: 'IonicColor', description: 'Color Ionic del botón', default: "'primary'" },
  { name: 'fill', type: "'solid' | 'outline' | 'clear' | 'default'", description: 'Estilo de relleno del botón', default: "'solid'" },
  { name: 'mode', type: "'md' | 'ios'", description: 'Modo de renderizado Ionic', default: "'md'" },
  { name: 'disabled', type: 'boolean', description: 'Deshabilita el botón y evita clicks', default: 'false' },
  { name: 'shadow', type: 'boolean', description: 'Muestra sombra en estado normal (50px)', default: 'true' },
  { name: 'status', type: 'boolean', description: 'Estado: false = contraído (50px), true = expandido (150px) con mensaje', default: 'false' },
]

const exampleCode = `<template>
  <LoadButton
    :status="isLoading"
    color="primary"
    fill="solid"
    @click="handleClick"
  >
    <template #icon-start>
      <ion-icon :icon="refreshOutline" />
    </template>
    <template #message>Guardando cambios...</template>
  </LoadButton>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { LoadButton } from '@dowar/ionic-extra-vue'
import { refreshOutline } from 'ionicons/icons'

const isLoading = ref(false)

async function handleClick() {
  isLoading.value = true
  await new Promise(r => setTimeout(r, 2000))
  isLoading.value = false
}
<\/script>`

function onClick() {
  console.log('LoadButton click, status:', status.value)
  status.value = !status.value
}
</script>

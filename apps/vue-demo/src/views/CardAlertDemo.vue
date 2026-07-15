<template>
  <ComponentDemo
    component-name="CardAlert"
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
              <ion-toggle v-model="props.border">
                <ion-label>Border</ion-label>
              </ion-toggle>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-toggle v-model="props.background" checked-color="success">
                <ion-label>Background (fondo coloreado)</ion-label>
              </ion-toggle>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-item>
          <ion-label position="stacked">Slot icon (nombre del icono)</ion-label>
          <ion-input v-model="iconSlot" placeholder="warning-outline" />
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Slot title</ion-label>
          <ion-input v-model="titleSlot" placeholder="Título de la alerta" />
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Slot sub-title</ion-label>
          <ion-input v-model="subTitleSlot" placeholder="Subtítulo opcional" />
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Slot content</ion-label>
          <ion-textarea v-model="contentSlot" :rows="4" placeholder="Contenido de la alerta..." />
        </ion-item>
      </ion-grid>
    </template>

    <template #preview>
      <CardAlert
        :color="props.color"
        :border="props.border"
        :background="props.background"
      >
        <template #icon>
          <ion-icon :icon="iconSlot" v-if="iconSlot" />
        </template>
        <template #title>{{ titleSlot }}</template>
        <template #sub-title>{{ subTitleSlot }}</template>
        <template #content>{{ contentSlot }}</template>
      </CardAlert>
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
  IonTextarea,
  IonIcon,
} from '@ionic/vue'
import { CardAlert } from '@dowar/ionic-extra-vue'
import ComponentDemo from '@/components/ComponentDemo.vue'
import { useSelectInterface } from '@/composables/useSelectInterface'

const { selectInterface } = useSelectInterface()
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark']

const props = reactive({
  color: 'primary' as const,
  border: false,
  background: false,
})

const iconSlot = ref('warning-outline')
const titleSlot = ref('Título de la Alerta')
const subTitleSlot = ref('Subtítulo opcional')
const contentSlot = ref('Este es el contenido principal de la tarjeta de alerta. Puedes personalizar todos los aspectos visuales usando las props.')

const propsDoc = [
  { name: 'color', type: 'string', description: 'Color Ionic para el borde y/o fondo del icono', default: "'primary'" },
  { name: 'border', type: 'boolean', description: 'Muestra un borde coloreado alrededor de la tarjeta', default: 'false' },
  { name: 'background', type: 'boolean', description: 'Aplica el color como fondo de la tarjeta (tint)', default: 'false' },
]

const exampleCode = `<template>
  <CardAlert
    color="danger"
    :border="true"
    :background="true"
  >
    <template #icon>
      <ion-icon :icon="alertCircleOutline" />
    </template>
    <template #title>Error Crítico</template>
    <template #sub-title>Sistema de pagos</template>
    <template #content>
      No se pudo procesar el pago. Verifica tu conexión e intenta de nuevo.
    </template>
  </CardAlert>
</template>

<script setup lang="ts">
import { CardAlert } from '@dowar/ionic-extra-vue'
import { alertCircleOutline } from 'ionicons/icons'
<\/script>`
</script>

<template>
  <ComponentDemo
    component-name="CardCode"
    :props-doc="propsDoc"
    :example-code="exampleCode"
  >
    <template #controls>
      <ion-grid>
        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Language</ion-label>
              <ion-select v-model="props.language" :interface="selectInterface">
                <ion-select-option value="default">Auto-detect</ion-select-option>
                <ion-select-option value="javascript">JavaScript</ion-select-option>
                <ion-select-option value="typescript">TypeScript</ion-select-option>
                <ion-select-option value="html">HTML</ion-select-option>
                <ion-select-option value="css">CSS</ion-select-option>
                <ion-select-option value="json">JSON</ion-select-option>
                <ion-select-option value="php">PHP</ion-select-option>
                <ion-select-option value="bash">Bash</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Color</ion-label>
              <ion-select v-model="props.color" :interface="selectInterface">
                <ion-select-option value="">Sin color</ion-select-option>
                <ion-select-option v-for="c in colors" :key="c" :value="c">{{ c }}</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="4">
            <ion-item>
              <ion-toggle v-model="props.border">
                <ion-label>Border</ion-label>
              </ion-toggle>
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
              <ion-toggle v-model="props.background" checked-color="success">
                <ion-label>Background</ion-label>
              </ion-toggle>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="4">
            <ion-item>
              <ion-toggle v-model="props.lineNumbers">
                <ion-label>Line Numbers</ion-label>
              </ion-toggle>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="4">
            <ion-item>
              <ion-toggle v-model="props.showCopyButton" checked-color="tertiary">
                <ion-label>Copy Button</ion-label>
              </ion-toggle>
            </ion-item>
          </ion-col>
          <ion-col size="12" size-md="4">
            <ion-item>
              <ion-toggle v-model="props.prettierFormat" checked-color="warning">
                <ion-label>Prettier Format</ion-label>
              </ion-toggle>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-row>
          <ion-col size="12" size-md="6">
            <ion-item>
              <ion-label position="stacked">Border Color</ion-label>
              <ion-select v-model="props.borderColor" :interface="selectInterface">
                <ion-select-option value="">Auto (según color prop)</ion-select-option>
                <ion-select-option v-for="c in colors" :key="c" :value="c">{{ c }}</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-col>
        </ion-row>

        <ion-item>
          <ion-label position="stacked">Código (prop code)</ion-label>
          <ion-textarea v-model="codeProp" :rows="8" />
        </ion-item>
      </ion-grid>
    </template>

    <template #preview>
      <CardCode
        :code="codeProp || undefined"
        :language="props.language"
        :color="props.color || undefined"
        :border="props.border"
        :border-color="props.borderColor || undefined"
        :shadow="props.shadow"
        :background="props.background"
        :line-numbers="props.lineNumbers"
        :show-copy-button="props.showCopyButton"
        :prettier-format="props.prettierFormat"
        @copy="onCopy"
      >
        <template #icon>
          <ion-icon :icon="logoVue" />
        </template>
        <template #title>Código de Ejemplo</template>
      </CardCode>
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
  IonIcon,
} from '@ionic/vue'
import { CardCode } from '@dowar/ionic-extra-vue'
import { logoVue } from 'ionicons/icons'
import ComponentDemo from '@/components/ComponentDemo.vue'
import { useSelectInterface } from '@/composables/useSelectInterface'

const { selectInterface } = useSelectInterface()
const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'light', 'medium', 'dark']

const props = reactive({
  language: 'typescript' as string,
  color: '' as string | undefined,
  border: true,
  borderColor: '' as string | undefined,
  shadow: true,
  background: false,
  lineNumbers: true,
  showCopyButton: true,
  prettierFormat: false,
})

const codeProp = ref(`interface User {
  id: number
  name: string
  email: string
}

async function fetchUsers(): Promise<User[]> {
  const response = await fetch('/api/users')
  if (!response.ok) {
    throw new Error('Failed to fetch users')
  }
  return response.json()
}

const users = await fetchUsers()
console.log('Users:', users)`)

const propsDoc = [
  { name: 'code', type: 'string | undefined', description: 'Código inline (alternativa al slot code)', default: 'undefined' },
  { name: 'language', type: 'string', description: 'Lenguaje para highlight.js', default: "'default'" },
  { name: 'color', type: 'IonicColor', description: 'Color Ionic para header y acentos', default: 'undefined' },
  { name: 'border', type: 'boolean', description: 'Muestra borde coloreado', default: 'false' },
  { name: 'borderColor', type: 'IonicColor', description: 'Color específico del borde', default: 'undefined' },
  { name: 'shadow', type: 'boolean', description: 'Activa sombra en la tarjeta', default: 'true' },
  { name: 'background', type: 'boolean', description: 'Fondo tint del color en el code block', default: 'false' },
  { name: 'lineNumbers', type: 'boolean', description: 'Activa números de línea y toggle', default: 'false' },
  { name: 'showCopyButton', type: 'boolean', description: 'Muestra botón de copiar al portapapeles', default: 'true' },
  { name: 'prettierFormat', type: 'boolean', description: 'Formatea con Prettier antes de highlight', default: 'false' },
]

const exampleCode = `<template>
  <CardCode
    language="typescript"
    color="primary"
    :border="true"
    :shadow="true"
    :line-numbers="true"
    :prettier-format="true"
    :code="codeExample"
  >
    <template #icon>
      <ion-icon :icon="logoVue" />
    </template>
    <template #title>Ejemplo TypeScript</template>
  </CardCode>
</template>

<script setup lang="ts">
import { CardCode } from '@dowar/ionic-extra-vue'
import { logoVue } from 'ionicons/icons'

const codeExample = \`function greet(name: string): string {
  return \`Hello, \${name}!\`
}\`
<\/script>`

function onCopy(code: string) {
  console.log('Código copiado:', code.length, 'chars')
}
</script>

<template>
  <ion-card
    class="card-code"
    :class="{
      'card-code-shadow': shadow,
      'card-code-no-shadow': !shadow,
      'card-code-background': background,
    }"
    :style="{
      border: '1px solid ' + borderCardColor,
      '--card-code-bg': background && color ? `var(--ion-color-${color}-tint)` : 'transparent',
    }"
    :color="background && color ? color : ''"
  >
    <ion-row class="ion-padding ion-align-items-center">
      <ion-col size="auto">
        <slot name="icon">
          <ion-icon :icon="codeSlashOutline" />
        </slot>
      </ion-col>

      <ion-col>
        <slot name="title">
          {{ languageTitle }}
        </slot>
      </ion-col>

      <ion-col size="auto">
        <div class="card-code-actions">
          <ion-button
            v-if="lineNumbers"
            fill="clear"
            size="small"
            aria-label="Toggle line numbers"
            @click="toggleLineNumbers"
          >
            <ion-icon :icon="listOutline" />
          </ion-button>

          <ion-button
            fill="clear"
            size="small"
            aria-label="Expand code"
            @click="openLightbox"
          >
            <ion-icon :icon="expandOutline" />
          </ion-button>

          <ion-button
            v-if="showCopyButton"
            fill="clear"
            size="small"
            aria-label="Copy code"
            @click="copyCode"
          >
            <ion-icon :icon="copied ? checkmarkOutline : copyOutline" />
          </ion-button>
        </div>
      </ion-col>
    </ion-row>

    <ion-card-content>
      <div class="code-wrapper">
        <pre><code ref="codeBlock" :class="lineNumbersClass" v-html="displayCode" /></pre>
      </div>
    </ion-card-content>
  </ion-card>

  <ion-modal
    :is-open="isLightboxOpen"
    @did-dismiss="isLightboxOpen = false"
    style="--width: 90vw; --height: 90vh;"
  >
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-button @click="isLightboxOpen = false">
            <ion-icon :icon="closeOutline" />
          </ion-button>
        </ion-buttons>
        <ion-title>{{ languageTitle }}</ion-title>
        <ion-buttons slot="end">
          <ion-button v-if="showCopyButton" @click="copyCode">
            <ion-icon :icon="copied ? checkmarkOutline : copyOutline" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <pre class="lightbox-code"><code v-html="displayCode" /></pre>
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
// 1. Imports (vue/ionicons/ionic)
import {
  ref,
  computed,
  onMounted,
  watch,
  useSlots,
  type VNode,
} from 'vue'
import {
  codeSlashOutline,
  listOutline,
  expandOutline,
  copyOutline,
  checkmarkOutline,
  closeOutline,
} from 'ionicons/icons'
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCol,
  IonContent,
  IonHeader,
  IonIcon,
  IonModal,
  IonRow,
  IonTitle,
  IonToolbar,
} from '@ionic/vue'

// 2. Composable imports — none

// 3. Child components — none

// 4. Types
type IonicColor = 'danger' | 'dark' | 'light' | 'medium' | 'primary' | 'secondary' | 'success' | 'tertiary' | 'warning' | (string & {})

// 5. Props & Emits
const props = withDefaults(
  defineProps<{
    code?: string
    language?: string
    color?: IonicColor
    border?: boolean
    borderColor?: IonicColor
    shadow?: boolean
    background?: boolean
    lineNumbers?: boolean
    showCopyButton?: boolean
    prettierFormat?: boolean
  }>(),
  {
    language: 'default',
    border: false,
    shadow: true,
    background: false,
    lineNumbers: false,
    showCopyButton: true,
    prettierFormat: false,
  },
)

const emit = defineEmits<{
  copy: [code: string]
}>()

// 6. Vars & const
const slots = useSlots() as Record<string, ((...args: any[]) => any[]) | undefined>

const isLightboxOpen = ref(false)
const showLineNumbers = ref(props.lineNumbers)
const copied = ref(false)
const codeBlock = ref<HTMLElement | null>(null)
const formattedCode = ref('')

// 7. Computed
const codeFromSlot = computed(() => {
  const codeSlot = slots.code
  if (!codeSlot) return ''
  return extractTextFromVNodes(codeSlot())
})

const sourceCode = computed(() => props.code ?? codeFromSlot.value)

const displayCode = computed(() => wrapLines(formattedCode.value || sourceCode.value))

const languageTitle = computed(() => {
  const titleSlot = slots.title
  if (titleSlot && titleSlot({}).length > 0) return ''
  if (props.language && props.language !== 'default') {
    return props.language.charAt(0).toUpperCase() + props.language.slice(1)
  }
  return 'Custom'
})

const lineNumbersClass = computed(() => ({
  'line-numbers': showLineNumbers.value,
}))

const borderCardColor = computed(() => {
  if (!props.border) return 'transparent'
  if (props.borderColor) return `var(--ion-color-${props.borderColor}-shade)`
  if (!props.color) return 'var(--ion-color-step-300, #ccc)'
  return `var(--ion-color-${props.color}-shade)`
})

// 8. Watch
watch(
  () => [props.code, props.prettierFormat, props.language],
  async () => {
    await formatAndHighlight()
  },
  { immediate: true },
)

watch(
  () => props.code,
  () => {
    copied.value = false
  },
)

// 9. Lifecycle
onMounted(async () => {
  await formatAndHighlight()
})

// 10. Functions
function wrapLines(code: string): string {
  if (!showLineNumbers.value) return code
  return code
    .split('\n')
    .map(line => `<span class="line">${line || '&nbsp;'}</span>`)
    .join('\n')
}

function toggleLineNumbers(): void {
  showLineNumbers.value = !showLineNumbers.value
}

function extractTextFromVNodes(vnodes: VNode[]): string {
  let text = ''
  for (const node of vnodes) {
    if (typeof node.children === 'string') {
      text += node.children
    } else if (Array.isArray(node.children)) {
      text += extractTextFromVNodes(node.children as VNode[])
    } else if (node.props?.code) {
      text += node.props.code
    }
  }
  return text
}

async function loadLanguage(lang: string): Promise<any> {
  if (lang === 'default' || !lang) return null
  const languageMap: Record<string, () => Promise<any>> = {
    javascript: () => import('highlight.js/lib/languages/javascript'),
    typescript: () => import('highlight.js/lib/languages/typescript'),
    html: () => import('highlight.js/lib/languages/xml'),
    xml: () => import('highlight.js/lib/languages/xml'),
    css: () => import('highlight.js/lib/languages/css'),
    json: () => import('highlight.js/lib/languages/json'),
    php: () => import('highlight.js/lib/languages/php'),
    bash: () => import('highlight.js/lib/languages/bash'),
    shell: () => import('highlight.js/lib/languages/bash'),
  }
  const loader = languageMap[lang]
  if (!loader) return null
  try {
    return await loader()
  } catch {
    return null
  }
}

async function formatWithPrettier(code: string, lang: string): Promise<string> {
  if (!props.prettierFormat) return code

  try {
    const prettier = await import('prettier/standalone')
    const plugins: any[] = []

    const pluginMap: Record<string, () => Promise<any>> = {
      html: () => import('prettier/plugins/html'),
      typescript: () => import('prettier/plugins/typescript'),
      babel: () => import('prettier/plugins/babel'),
      estree: () => import('prettier/plugins/estree'),
      postcss: () => import('prettier/plugins/postcss'),
      css: () => import('prettier/plugins/postcss'),
    }

    const pluginKey = lang === 'default' ? 'html' : lang
    const loader = pluginMap[pluginKey]
    if (loader) {
      plugins.push(await loader())
    }

    if (lang === 'php') {
      const phpPlugin = await import('@prettier/plugin-php')
      plugins.push(phpPlugin)
    }

    const parserMap: Record<string, string> = {
      javascript: 'babel',
      typescript: 'typescript',
      html: 'html',
      xml: 'html',
      css: 'css',
      json: 'babel',
      php: 'php',
      bash: 'markdown',
      shell: 'markdown',
    }

    const parser = parserMap[lang] || 'babel'

    const result = await prettier.format(code, {
      parser,
      plugins,
      semi: true,
      singleQuote: true,
    })
    return result
  } catch {
    return code
  }
}

async function highlightCode(code: string, lang: string): Promise<string> {
  try {
    const hljsModule = await import('highlight.js')
    const hljs = (hljsModule as any).default || hljsModule
    if (lang !== 'default') {
      const langModule = await loadLanguage(lang)
      if (langModule) {
        hljs.registerLanguage(lang, langModule.default || langModule)
        const result = hljs.highlight(code, { language: lang })
        return result.value
      }
    }
    const result = hljs.highlightAuto(code)
    return result.value
  } catch {
    return code
  }
}

async function formatAndHighlight(): Promise<void> {
  const formatted = await formatWithPrettier(sourceCode.value, props.language)
  const highlighted = await highlightCode(formatted, props.language)
  formattedCode.value = highlighted
}

function openLightbox(): void {
  isLightboxOpen.value = true
}

function copyCode(): void {
  navigator.clipboard.writeText(sourceCode.value)
  copied.value = true
  emit('copy', sourceCode.value)
  setTimeout(() => {
    copied.value = false
  }, 2000)
}
</script>

<style scoped>
.card-code {
  --border-radius: 8px;
}

.card-code-shadow,
.card-code-shadow::part(native) {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.card-code-no-shadow,
.card-code-no-shadow::part(native) {
  box-shadow: none;
}

.card-code-background .code-wrapper pre {
  background: var(--card-code-bg, var(--ion-color-step-50, #f5f5f5));
}

.card-code-actions {
  display: flex;
  gap: 4px;
  justify-content: flex-end;
}

.code-wrapper {
  overflow-x: auto;
  position: relative;
}

.code-wrapper pre {
  margin: 0;
  padding: 16px;
  background: var(--ion-color-step-50, #f5f5f5);
  border-radius: 4px;
  font-size: 13px;
  line-height: 1.5;
}

.code-wrapper code {
  font-family: 'Fira Code', 'Consolas', monospace;
}

.lightbox-code {
  font-size: 14px;
  line-height: 1.6;
  overflow-x: auto;
}

.line-numbers {
  counter-reset: line;
}

.line-numbers .line::before {
  content: counter(line);
  counter-increment: line;
  display: inline-block;
  width: 24px;
  padding-right: 8px;
  text-align: right;
  color: var(--ion-color-step-400, #999);
}
</style>

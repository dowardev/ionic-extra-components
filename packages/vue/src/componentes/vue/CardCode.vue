<template>
  <ion-card
    class="card-code"
    :class="{ 'no-shadow': !shadow, 'custom-border': border }"
    :style="border && color ? { '--border-color': `var(--ion-color-${color})` } : {}"
  >
    <ion-card-header
      v-if="showCopyButton || $slots.title || $slots.icon"
      class="card-code-header"
    >
      <div v-if="$slots.icon" class="card-code-icon">
        <slot name="icon" />
      </div>
      <ion-card-title v-if="$slots.title">
        <slot name="title" />
      </ion-card-title>
      <ion-button
        fill="clear"
        size="small"
        color="medium"
        :aria-label="copied ? 'Código copiado' : 'Copiar código'"
        @click="copyToClipboard"
      >
        <ion-icon
          :icon="copied ? checkmarkOutline : copyOutline"
          :color="copied ? 'success' : 'medium'"
          aria-hidden="true"
        />
        <span v-if="copied" class="copy-feedback">Copiado</span>
      </ion-button>
    </ion-card-header>

    <ion-card-content class="card-code-content">
      <pre
        v-if="code"
        class="code-block"
        :class="{ 'line-numbers': lineNumbers }"
      ><code
  v-html="highlightedCode"
></code></pre>

      <p v-else class="placeholder-text">
        Sin contenido de código para mostrar
      </p>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon } from "@ionic/vue";
import { copyOutline, checkmarkOutline } from "ionicons/icons";
import { ref, watch, onMounted, onUnmounted } from "vue";
import Prism from "prismjs";

const props = withDefaults(
  defineProps<{
    code: string;
    language?: string;
    lineNumbers?: boolean;
    showCopyButton?: boolean;
    color?: string;
    border?: boolean;
    shadow?: boolean;
    prettierFormat?: boolean;
  }>(),
  {
    code: "",
    language: "javascript",
    lineNumbers: false,
    showCopyButton: true,
    color: "",
    border: false,
    shadow: true,
    prettierFormat: false,
  },
);

const emit = defineEmits<{
  (e: "copy", value: string): void;
}>();

const copied = ref(false);
let timeoutId: ReturnType<typeof setTimeout> | null = null;

async function loadLanguage(lang: string) {
  if (Prism.languages[lang]) return;
  try {
    await import(`prismjs/components/prism-${lang}`);
  } catch {
    if (lang !== "javascript") {
      await loadLanguage("javascript");
    }
  }
}

function wrapLines(html: string): string {
  const lines = html.split("\n");
  if (lines.length <= 1) return html;
  return lines.map((line) => `<span class="line">${line || " "}</span>`).join("\n");
}

const highlightedCode = ref("");

async function highlight() {
  if (!props.code) {
    highlightedCode.value = "";
    return;
  }

  await loadLanguage(props.language);

  const html = Prism.highlight(
    props.code,
    Prism.languages[props.language] || Prism.languages.javascript,
    props.language,
  );

  highlightedCode.value = props.lineNumbers ? wrapLines(html) : html;
}

async function copyToClipboard() {
  try {
    await navigator.clipboard.writeText(props.code);
    copied.value = true;
    emit("copy", props.code);
    timeoutId = setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch {
    emit("copy", "");
  }
}

watch(() => props.code, highlight);
watch(() => props.language, highlight);
watch(() => props.lineNumbers, highlight);

onMounted(highlight);

onUnmounted(() => {
  if (timeoutId) {
    clearTimeout(timeoutId);
  }
});
</script>

<style scoped>
.card-code {
  margin: 0;
  overflow: hidden;
}

.card-code-icon {
  display: flex;
  align-items: center;
}

.card-code-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
}

.card-code-content {
  padding: 0;
}

.code-block {
  margin: 0;
  padding: 16px 24px;
  overflow-x: auto;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  font-size: 0.875rem;
  line-height: 1.6;
  background: transparent;
  tab-size: 2;
}

.code-block.line-numbers {
  counter-reset: line-number;
  padding-left: 0;
}

.code-block.line-numbers .line {
  display: block;
  counter-increment: line-number;
  padding-left: 48px;
  position: relative;
}

.code-block.line-numbers .line::before {
  content: counter(line-number);
  position: absolute;
  left: 0;
  top: 0;
  width: 36px;
  padding-right: 12px;
  text-align: right;
  color: var(--ion-color-step-350, #999);
  user-select: none;
  opacity: 0.6;
}

.placeholder-text {
  padding: 16px;
  text-align: center;
  color: var(--ion-color-step-500);
  font-style: italic;
}

.custom-border {
  border: 1px solid var(--border-color, var(--ion-color-step-200, #e0e0e0));
}

.copy-feedback {
  margin-left: 4px;
  font-size: 0.75rem;
}

@media (prefers-color-scheme: dark) {
  .code-block :deep(.token.comment),
  .code-block :deep(.token.prolog),
  .code-block :deep(.token.doctype),
  .code-block :deep(.token.cdata) {
    color: #6a9955;
  }

  .code-block :deep(.token.punctuation) {
    color: #d4d4d4;
  }

  .code-block :deep(.token.property),
  .code-block :deep(.token.tag),
  .code-block :deep(.token.boolean),
  .code-block :deep(.token.number),
  .code-block :deep(.token.constant),
  .code-block :deep(.token.symbol),
  .code-block :deep(.token.deleted) {
    color: #ce9178;
  }

  .code-block :deep(.token.selector),
  .code-block :deep(.token.attr-name),
  .code-block :deep(.token.string),
  .code-block :deep(.token.char),
  .code-block :deep(.token.builtin),
  .code-block :deep(.token.inserted) {
    color: #b5cea8;
  }

  .code-block :deep(.token.operator),
  .code-block :deep(.token.entity),
  .code-block :deep(.token.url),
  .code-block :deep(.language-css .token.string),
  .code-block :deep(.style .token.string) {
    color: #d4d4d4;
  }

  .code-block :deep(.token.atrule),
  .code-block :deep(.token.attr-value),
  .code-block :deep(.token.keyword) {
    color: #569cd6;
  }

  .code-block :deep(.token.function),
  .code-block :deep(.token.class-name) {
    color: #dcdcaa;
  }

  .code-block :deep(.token.regex),
  .code-block :deep(.token.important) {
    color: #d16969;
  }

  .code-block :deep(.token.important),
  .code-block :deep(.token.bold) {
    font-weight: bold;
  }

  .code-block :deep(.token.italic) {
    font-style: italic;
  }

  .code-block :deep(.token.entity) {
    cursor: help;
  }
}

@media (prefers-color-scheme: light) {
  .code-block :deep(.token.comment),
  .code-block :deep(.token.prolog),
  .code-block :deep(.token.doctype),
  .code-block :deep(.token.cdata) {
    color: #008000;
  }

  .code-block :deep(.token.punctuation) {
    color: #666;
  }

  .code-block :deep(.token.property),
  .code-block :deep(.token.tag),
  .code-block :deep(.token.boolean),
  .code-block :deep(.token.number),
  .code-block :deep(.token.constant),
  .code-block :deep(.token.symbol),
  .code-block :deep(.token.deleted) {
    color: #905;
  }

  .code-block :deep(.token.selector),
  .code-block :deep(.token.attr-name),
  .code-block :deep(.token.string),
  .code-block :deep(.token.char),
  .code-block :deep(.token.builtin),
  .code-block :deep(.token.inserted) {
    color: #690;
  }

  .code-block :deep(.token.operator),
  .code-block :deep(.token.entity),
  .code-block :deep(.token.url),
  .code-block :deep(.language-css .token.string),
  .code-block :deep(.style .token.string) {
    color: #9a6e3a;
  }

  .code-block :deep(.token.atrule),
  .code-block :deep(.token.attr-value),
  .code-block :deep(.token.keyword) {
    color: #07a;
  }

  .code-block :deep(.token.function),
  .code-block :deep(.token.class-name) {
    color: #dd4a68;
  }

  .code-block :deep(.token.regex),
  .code-block :deep(.token.important) {
    color: #e90;
  }

  .code-block :deep(.token.important),
  .code-block :deep(.token.bold) {
    font-weight: bold;
  }

  .code-block :deep(.token.italic) {
    font-style: italic;
  }

  .code-block :deep(.token.entity) {
    cursor: help;
  }
}
</style>
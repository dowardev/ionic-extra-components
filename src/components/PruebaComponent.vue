<template>
  <ion-card
    :class="['custom-border', { 'no-shadow': props.shadow == false }]"
    :style="{ '--hex-border': borderColor }"
    class="ion-padding"
  >
    <ion-row>
      <ion-col size="11">
        <ion-row>
          <ion-col size="1" style="display: flex">
            <div style="font-size: 22px">
              <div v-if="$slots.icon">
                <slot name="icon"></slot>
              </div>

              <div v-else>
                <ion-icon :color="hexColor" :icon="codeOutline"></ion-icon>
              </div>
            </div>
          </ion-col>

          <ion-col size="11">
            <ion-card-title>
              <div v-if="language == 'default'">Desconocido</div>

              <div v-else>
                {{ language.charAt(0).toUpperCase() + language.slice(1) }}
              </div>
            </ion-card-title>
          </ion-col>
        </ion-row>
      </ion-col>

      <ion-col size="1" class="ion-align-items-center" style="display: flex">
        <ion-button size="small" fill="clear" @click="copyContent()">
          <ion-icon slot="icon-only" :icon="copyOutline"></ion-icon>
        </ion-button>
      </ion-col>
    </ion-row>

    <ion-row>
      <ion-col size="12">
        <pre><code id="codeContent" ref="codeBlock" :class="languageClass">{{ codeText }}</code></pre>
      </ion-col>
    </ion-row>
  </ion-card>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch, nextTick, VNode } from "vue";
import hljs from "highlight.js";
import { useSlots } from "vue";
import { copyOutline, codeOutline } from "ionicons/icons";
import "highlight.js/styles/github.css";

// interface
type IndentationRule = {
  increase: RegExp;
  decrease: RegExp;
  skipIncrease: RegExp;
};
type SupportedLanguages =
  | "html"
  | "javascript"
  | "typescript"
  | "php"
  | "default";
type IndentationRules = Record<SupportedLanguages, IndentationRule>;
type SupportedColors =
  | "primary"
  | "secondary"
  | "tertiary"
  | "success"
  | "warning"
  | "danger"
  | "light"
  | "medium"
  | "dark"
  | string;

// components props
const props = withDefaults(
  defineProps<{
    color?: SupportedColors;
    border?: boolean;
    language?: SupportedLanguages;
    shadow?: boolean;
  }>(),
  {
    language: "default",
    color: "",
    border: false,
    shadow: true,
  },
);
// end components props

// vars
const codeBlock = ref<HTMLElement | null>(null);
const languageClass = computed(() => `language-${props.language}`);
const indentationRules: IndentationRules = {
  html: {
    increase: /<[^/][^>]*>(?!.*<\/)/,
    decrease: /<\//,
    skipIncrease: /<.*\/>|<.*>.*<\/.*>/,
  },
  javascript: {
    increase:
      /({|\[|\()$|^(\s*)(if|else|while|for|function|class|do|switch)\b.*{$/,
    decrease: /^(}|\]|\))$|^(\s*)(\}|\]|\))/,
    skipIncrease: /^(?![^]*{).*$/,
  },
  typescript: {
    increase:
      /({|\[|\()$|^(\s*)(if|else|while|for|function|class|do|switch|interface)\b.*{$/,
    decrease: /^(}|\]|\))$|^(\s*)(\}|\]|\))/,
    skipIncrease: /^(?![^]*{).*$/,
  },
  php: {
    increase:
      /({|\[|\()$|^(\s*)(if|else|while|for|foreach|function|class|do)\b/,
    decrease: /(}|\]|\))$|^(\s*)(\}|\]|\))/,
    skipIncrease: /^(?![^]*{).*$/,
  },
  default: {
    increase: /({|\[|\()$|.*{$/,
    decrease: /^(}|\]|\))$|^(\s*)(\}|\]|\))/,
    skipIncrease: /^(?![^]*{).*$/,
  },
};
const hexColor = ref("#1B1F2326");
const borderColor = computed(() =>
  props.border ? hexColor.value : "transparent",
);
const slots = useSlots() as { code?: () => VNode[] }; // Define el tipo de los slots
// end vars

// life
onMounted(() => {
  if (codeBlock.value) {
    hljs.highlightElement(codeBlock.value);
  }
});

const codeText = computed(() => {
  const slot = slots.code;
  if (!slot) return "";

  let text = "";
  const nodes = slot();

  nodes.forEach((node) => {
    if (typeof node.children === "string") {
      text += node.children;
    } else if (Array.isArray(node.children)) {
      node.children.forEach((child) => {
        if (typeof child === "string") {
          text += child;
        }
      });
    }
  });

  text = text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

  // Formatear el texto inicial
  text = text
    .replace(/({)/g, " $1\n")
    .replace(/(})/g, "\n$1")
    .replace(/;/g, ";\n")
    .replace(/>\s+</g, ">\n<")
    .replace(/\n\s+/g, "\n")
    .replace(/^\s+|\s+$/g, "");

  const language = props.language.toLowerCase() as SupportedLanguages;
  const rules = indentationRules[language] || indentationRules.default;

  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  let indent = 0;
  const indentedLines = lines.map((line) => {
    if (rules.decrease.test(line)) {
      indent = Math.max(0, indent - 1);
    }
    const currentIndent = " ".repeat(indent * 2);
    const indentedLine = currentIndent + line;
    if (rules.increase.test(line) && !rules.skipIncrease.test(line)) {
      indent++;
    }
    return indentedLine;
  });

  return indentedLines.join("\n").trimStart();
});

watch(
  () => props.color,
  (newValue) => {
    if (props.color)
      hexColor.value = getComputedStyle(document.documentElement)
        .getPropertyValue(`--ion-color-${newValue}`)
        .trim();
    else hexColor.value = "#1B1F2326";
  },
  { immediate: true },
);

watch(
  codeText,
  async () => {
    if (codeBlock.value) {
      codeBlock.value.removeAttribute("data-highlighted");
      await nextTick();
      hljs.highlightElement(codeBlock.value);
    }
  },
  { immediate: true },
);
// end life

// functions
function copyContent() {
  if (codeBlock.value) {
    const content = codeBlock.value.textContent || "";
    navigator.clipboard
      .writeText(content)
      .then(() => console.log("Content copied!"))
      .catch((err) => console.error("Failed to copy content: ", err));
  }
}
</script>

<style scoped>
.no-shadow {
  box-shadow: none !important;
}

pre {
  box-shadow: none !important;
  white-space: pre !important;
  word-wrap: break-word !important;
  background: transparent !important;
  padding: 0 !important;
  margin: 0 !important;
}

code {
  font-family: "Fira Code", monospace;
  color: var(--ion-color-dark);
  background: transparent !important;
  display: block;
  white-space: pre !important;
  padding: 1em !important;
}

.shadow {
  box-shadow:
    rgba(0, 0, 0, 0.02) 0px 1px 3px 0px,
    rgba(27, 31, 35, 0.15) 0px 0px 0px 1px;
}

.custom-border {
  border: 1px solid var(--hex-border);
}
</style>

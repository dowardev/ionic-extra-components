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
        <pre><code ref="codeBlock" :class="languageClass">{{ formattedCode }}</code></pre>
      </ion-col>
    </ion-row>
  </ion-card>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick, VNode } from "vue";
import { useSlots } from "vue";
import { copyOutline, codeOutline } from "ionicons/icons";
import hljs from "highlight.js/lib/core";
import xml from "highlight.js/lib/languages/xml";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import json from "highlight.js/lib/languages/json";
import php from "highlight.js/lib/languages/php";
import css from "highlight.js/lib/languages/css";
import "highlight.js/styles/github.css";

// Register languages with highlight.js
hljs.registerLanguage("vue", xml);
hljs.registerLanguage("html", xml);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("php", php);
hljs.registerLanguage("css", css);

// prettier plugins
import prettier from "prettier/standalone";
import prettierPluginHtml from "prettier/plugins/html";
import prettierPluginTypescript from "prettier/plugins/typescript";
import prettierPluginBabel from "prettier/plugins/babel";
import prettierPluginEstree from "prettier/plugins/estree";
import prettierPluginPhp from "@prettier/plugin-php/standalone";
import prettierPluginPostcss from "prettier/plugins/postcss";

// interface
type SupportedLanguages =
  | "html"
  | "javascript"
  | "typescript"
  | "php"
  | "vue"
  | "json"
  | "css"
  | "default";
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
    prettierFormat?: boolean;
    code?: string;
  }>(),
  {
    language: "default",
    color: "",
    border: false,
    shadow: true,
    prettier: false,
    code: "",
  },
);
// end components props

// vars
const codeBlock = ref<HTMLElement | null>(null);
const hexColor = ref("#1B1F2326");
const borderColor = computed(() =>
  props.border ? hexColor.value : "transparent",
);
const slots = useSlots() as { code?: () => VNode[] };
const formattedCode = ref("");
// end vars

// life
const languageClass = computed(() =>
  props.language !== "default" ? `language-${props.language}` : "",
);

const rawCode = computed(() => {
  if (props.code) {
    return props.code;
  }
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
  return text;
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
  () => [rawCode.value, props.prettierFormat, props.language],
  async ([newCode]) => {
    let code = typeof newCode === "string" ? newCode : "";

    if (props.language !== "default" && props.prettierFormat) {
      try {
        const plugins = [];

        if (props.language === "php") {
          plugins.push(prettierPluginPhp);
        }

        if (props.language === "javascript" || props.language === "json") {
          plugins.push(prettierPluginBabel);
          plugins.push(prettierPluginEstree);
        }

        if (props.language === "typescript") {
          plugins.push(prettierPluginTypescript);
          plugins.push(prettierPluginEstree);
        }

        if (props.language === "vue" || props.language === "html") {
          plugins.push(prettierPluginHtml);
          plugins.push(prettierPluginTypescript);
          plugins.push(prettierPluginEstree);
        }

        if (props.language === "css") {
          plugins.push(prettierPluginPostcss);
        }

        code = await prettier.format(code, {
          parser: props.language === "json" ? "json" : props.language,
          plugins,
          arrowParens: "always",
          bracketSameLine: false,
          bracketSpacing: true,
          semi: true,
          singleQuote: false,
          jsxSingleQuote: false,
          quoteProps: "as-needed",
          trailingComma: "all",
          singleAttributePerLine: false,
          htmlWhitespaceSensitivity: "css",
          vueIndentScriptAndStyle: false,
          proseWrap: "preserve",
          insertPragma: false,
          printWidth: 80,
          requirePragma: false,
          tabWidth: 2,
          useTabs: false,
          embeddedLanguageFormatting: "off",
        });
      } catch (error) {
        console.error("Prettier formatting error:", error);
      }
    }

    formattedCode.value = code;

    if (codeBlock.value) {
      codeBlock.value.removeAttribute("data-highlighted");
      await nextTick();
      if (props.language !== "default") {
        hljs.highlightElement(codeBlock.value);
      }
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

<template>
  <ion-card class="docs-prop-card">
    <ion-card-header v-if="variant === 'anatomy'">
      <ion-card-title>{{ name }}</ion-card-title>
    </ion-card-header>
    <ion-card-content>
      <div v-if="variant === 'prop'" class="prop-header">
        <code class="prop-name">{{ name }}</code>
      </div>
      <table class="prop-table">
        <tbody>
          <tr v-for="row in rows" :key="row.kind">
            <th scope="row">{{ t({ key: row.labelKey }) }}</th>
            <td>
              <code v-if="row.kind === 'attribute'">{{ row.value }}</code>
              <code v-else-if="row.kind === 'type'" class="prop-type">{{ formatType({ type: row.value }) }}</code>
              <template v-else-if="row.kind === 'default'">
                <code v-if="row.value !== ''">{{ row.value }}</code>
                <span v-else class="text-muted">—</span>
              </template>
              <template v-else>{{ row.value }}</template>
            </td>
          </tr>
        </tbody>
      </table>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
// 1. Imports (vue/ionicons/ionic)
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent } from "@ionic/vue"
import { computed } from "vue"
import TranslationComponent from "@/controllers/translationController"
import { formatType } from "@/utils/formatType"

// 4. Types (import type only)
import type { AnatomyItem, PropsTableItem, PropRow } from "@/types/docProps"

// 5. Props & Emits
const props = defineProps<{
  variant: "prop" | "anatomy"
  prop?: PropsTableItem
  item?: AnatomyItem
}>()

// 6. Vars & const
const translationComponent = new TranslationComponent()

// 8. Computed
const source = computed(() => (props.variant === "prop" ? props.prop : props.item))
const name = computed(() => source.value?.name ?? "")

const rows = computed<PropRow[]>(() => {
  const s = source.value
  if (!s) return []
  if (props.variant === "prop") {
    const p = s as PropsTableItem
    return [
      { kind: "description", labelKey: "componentDocs.description", value: p.description },
      { kind: "attribute", labelKey: "componentDocs.attribute", value: p.attribute },
      { kind: "type", labelKey: "componentDocs.type", value: p.type },
      { kind: "default", labelKey: "componentDocs.default", value: p.default },
    ]
  }
  const a = s as AnatomyItem
  return [
    { kind: "attribute", labelKey: "componentDocs.attribute", value: a.attribute },
    { kind: "description", labelKey: "componentDocs.description", value: a.description },
  ]
})

// 10. Functions (named parameters pattern)
function t(params: { key: string }): string {
  const { key } = params
  return translationComponent.getTranslation({ key })
}
</script>

<style scoped>
.docs-prop-card {
  margin-bottom: 12px;
}
.prop-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.prop-name {
  font-weight: 600;
  font-size: 0.9375rem;
}
.prop-type {
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 0.8125rem;
}
.text-muted {
  color: var(--ion-text-color-step-400);
  font-style: italic;
}
</style>

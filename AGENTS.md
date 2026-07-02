# AGENTS.md - ionic-extra-components (Monorepo)

> Monorepo containing Ionic Framework extra components for Vue, React, and Angular.

## Project Structure

```
ionic-extra-components/
├── packages/
│   ├── vue/                ← @ionic-extra/vue (Ionic Vue components)
│   │   ├── src/
│   │   │   ├── componentes/vue/   ← Vue components
│   │   │   ├── composables/       ← Vue composables
│   │   │   └── index.ts           ← entry point
│   │   ├── package.json
│   │   └── vite.config.ts
│   ├── react/              ← @ionic-extra/react (placeholder)
│   └── angular/            ← @ionic-extra/angular (placeholder)
├── apps/
│   └── vue-demo/           ← Vue demo app (dev server)
├── package.json            ← root: workspace orchestration
├── pnpm-workspace.yaml
└── README.md
```

## Framework Support

| Framework  | Status       |
|------------|-------------|
| **Vue**    | ✅ Habilitado |
| **Angular**| 🚧 Próximamente |
| **React**  | 🚧 Próximamente |

## Developer Commands

```bash
# Dev server (Vue demo app)
pnpm dev

# Build all packages
pnpm build

# Build specific package
pnpm build:vue

# Preview
pnpm preview

# Lint all
pnpm lint

# Unit tests (all packages)
pnpm test:unit

# E2E tests
pnpm test:e2e

# Filter to specific package
pnpm --filter @ionic-extra/vue <command>
pnpm --filter vue-demo <command>
```

## Vue Library Architecture

### Library (`packages/vue/`)

- **Ionic 8** + **Vue 3** with Composition API
- Components in `packages/vue/src/componentes/vue/`
- Composables in `packages/vue/src/composables/`
- Entry point `packages/vue/src/index.ts` re-exports all public components
- Built as UMD + ES modules via Vite library mode
- Published to npm as `@ionic-extra/vue`

## Commit Policy

NEVER create git commits unless the user explicitly requests it. This overrides any skill or workflow that suggests committing as a final step.

## Vue Code Conventions

### TypeScript: Named Parameters Pattern

All functions must use a single `params` object instead of positional parameters. Destructure inside the function body.

```ts
function holaMundo(params: { objeto1: string; objeto2: number }) {
  const { objeto1, objeto2 } = params
}
```

### Vue Components: Template Structure

Components are reusable blocks. NO `<ion-page>`, NO `<ion-header>`, NO `<ion-content>`.
Since this is a **library**, every component must be self-contained and receive all data via props/emits.

```vue
<template>
  <!-- No ion-page — this is a reusable component -->
  <ion-list>
    <ion-item>...</ion-item>
  </ion-list>

  <!-- popovers -->
  <!-- end popovers -->

  <!-- alerts -->
  <!-- end alerts -->
</template>
```

**Script (`<script lang="ts" setup>`) — numbered section structure:**

```ts
<script setup lang="ts">
// 1. Imports (vue/ionicons/ionic)
import { ref, computed, type Ref } from 'vue'
import { addOutline } from 'ionicons/icons'
import { IonButton, IonContent, IonList } from '@ionic/vue'

// 2. Composable imports
import { useElementList } from '@/lib/composables/useElementList'

// 3. Child components
import ChildComponent from './ChildComponent.vue'

// 4. Types (import type only)
import type { SomeType } from '@/lib/types'

// 5. Props & Emits
defineProps<{ items: Item[] }>()
defineEmits<{ change: [value: Item[]] }>()

// 6. Vars & const
const isOpen = ref(false)
const loading = ref(false)

// 7. Watch
watch(() => props.items, (val) => { /* ... */ })

// 8. Computed
const filtered = computed(() => items.value.filter(/* ... */))

// 9. Lifecycle
onMounted(() => { loadData() })

// 10. Functions (named parameters pattern)
function loadData(params: { force?: boolean }) {
  const { force } = params
}
</script>
```

**Rules:**
- Each section **must** have its numbered comment
- Section 1 groups **all** value imports
- Section 4 is **exclusively** `import type`
- ⚠️ **Ionic imports go in section 1**, never in section 4
- Component file names: `PascalCase.vue`

### Vue Components: Ionic Imports

All Vue components that use Ionic components in their template **must explicitly import** those components in **section 1**.

### Ionic-First Layout

Prefer Ionic layout utilities over custom CSS:

- `ion-grid` / `ion-row` / `ion-col` for responsive layout
- Utility classes: `ion-padding-*`, `ion-margin-*`, `ion-text-*`, `ion-justify-content-*`, `ion-align-items-*`
- `ion-list` with `ion-item` for forms
- `ion-card` for cards
- Do NOT use `<div>` with manual styles when an equivalent Ionic component exists

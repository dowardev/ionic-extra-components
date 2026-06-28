# AGENTS.md - ionic-extra-components (Vue)

> This guide covers the **Vue** implementation of the library.

## Project Structure

Library package (npm) for Ionic Framework extra components.

- `src/lib/` — Library source code
  - `componentes/vue/` — Ionic Vue components
  - `composables/` — Vue composables
  - `index.ts` — Library entry point (exports)
- `src/views/` — Demo pages for development
- `src/router/` — Vue Router (dev app)
- `src/theme/` — CSS variables

## Framework Support

| Framework  | Status       |
|------------|-------------|
| **Vue**    | ✅ Habilitado |
| **Angular**| 🚧 Próximamente |
| **React**  | 🚧 Próximamente |

This AGENTS.md is specific to the **Vue** implementation. Angular and React implementations will have their own guidelines.

## Developer Commands

```bash
# Dev server (demo app)
pnpm run dev

# Build library
pnpm run build              # vue-tsc + vite build

# Preview build
pnpm run preview

# Lint
pnpm run lint

# Unit tests
pnpm run test:unit

# E2E tests (Cypress)
pnpm run test:e2e
```

## Architecture

### Library (`src/lib/`)

- **Ionic 8** + **Vue 3** with Composition API (this guide covers Vue only)
- Components in `src/lib/componentes/vue/`
- Composables in `src/lib/composables/`
- Entry point `src/lib/index.ts` re-exports all public components
- Built as UMD + ES modules via Vite library mode
- Published to npm as `ionic-extra-components`

## Commit Policy

NEVER create git commits unless the user explicitly requests it. This overrides any skill or workflow that suggests committing as a final step.

## Code Conventions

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

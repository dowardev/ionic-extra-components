# ionic-extra-components

[![npm version](https://img.shields.io/npm/v/@dowar/ionic-extra-vue?style=flat-square)](https://www.npmjs.com/package/@dowar/ionic-extra-vue)
[![license](https://img.shields.io/npm/l/ionic-extra-components?style=flat-square)](LICENSE)
[![Ionic Vue](https://img.shields.io/badge/Ionic%2FVue-%5E8.8.12-blue?style=flat-square)](https://ionicframework.com/docs/vue)

> Wrappers, use cases and extra utilities for Ionic Framework.
> Compatible with **Vue (active)**, with plans for Angular and React.

> **Notice for `ionic-extra-components` users:** this package has been renamed
> to `@dowar/ionic-extra-vue`. See [MIGRATING.md](packages/vue/MIGRATING.md) for
> migration instructions.

> **Beta notice** — This library is in pre-1.0 development. Components and
> APIs may change between minor versions. Use in production at your own
> discretion.

---

## 📦 Installation as a library

### Framework status

| Framework | Package | Status |
|---|---|---|
| Vue 3 | `@dowar/ionic-extra-vue` | ✅ Active |
| Angular | `@dowar/ionic-extra-angular` | 🚧 Coming soon |
| React | `@dowar/ionic-extra-react` | 🚧 Coming soon |

### Vue (active)

```bash
pnpm add @dowar/ionic-extra-vue
# or
npm install @dowar/ionic-extra-vue
```

```vue
<script setup lang="ts">
import { CardAlert } from '@dowar/ionic-extra-vue'
</script>

<template>
  <CardAlert color="primary" title="Hello!" message="Ready to use component." />
</template>
```

Full documentation, examples and component props at
**[ionic-components.dowar.xyz](https://ionic-components.dowar.xyz/)**.

---

## 🧩 Available components (Vue)

| Component | Description | Docs |
|---|---|---|
| `LoadButton` | Button with loading state and animation | [docs](https://ionic-components.dowar.xyz/components/button-expand) |
| `CardAlert` | Card with info message and dynamic color | [docs](https://ionic-components.dowar.xyz/components/card-alert) |
| `CardOptionsExpand` | Expandable accordion for long content | [docs](https://ionic-components.dowar.xyz/components/card-expand-options) |
| `CardCode` | Code block with syntax highlighting | [docs](https://ionic-components.dowar.xyz/components/card-code) |
| `ListComponent` | Generic list with editable items | [docs](https://ionic-components.dowar.xyz/components/list) |

---

## 🛠 For contributors

### Monorepo structure

```
ionic-extra-components/
├── packages/
│   ├── vue/          → @dowar/ionic-extra-vue          (active)
│   ├── react/        → @dowar/ionic-extra-react        (coming soon)
│   └── angular/      → @dowar/ionic-extra-angular      (coming soon)
├── apps/
│   └── docs/         → public site (ionic-components.dowar.xyz)
├── guides/           → templates for components and composables
├── DEPLOY.md         → deployment guide
└── AGENTS.md         → code conventions (for AI)
```

### Tech stack

| Tool | Version |
|---|---|
| pnpm workspaces | >= 9 |
| Node | LTS |
| Vue | 3.5 |
| Ionic Vue | 8.8.12 |
| Vite | 6 (docs) / 5 (library) |
| TypeScript | 5.7 |

### Main commands

```bash
# Dev server (docs)
pnpm dev

# Build packages + docs
pnpm build

# Unit tests
pnpm test:unit

# Lint
pnpm lint
```

### Publishing changes

See [DEPLOY.md](DEPLOY.md) for the full automated deployment and npm publishing process.

### Translations (i18n)

The docs site is translated with **lingo.dev** (AI-powered, source: `apps/docs/i18n/es.json`).
Currently covered languages:

- **es** — Spanish (source, always maintained in-repo)
- **en** — English (auto-translated by lingo.dev to `apps/docs/i18n/en.json`)
- **pt** — Portuguese (auto-translated by lingo.dev to `apps/docs/i18n/pt.json`)

To sync strings after editing them, see the [i18n workflow](DEPLOY.md#i18n-workflow-lingodev)
in DEPLOY.md (API key stored in a local `.env` as `LINGODOTDEV_API_KEY`).

---

## 📄 License

[GPL-3.0](LICENSE)

[![Built with Gentle-AI](https://raw.githubusercontent.com/Gentleman-Programming/gentle-ai/main/docs/assets/brand/built-with-gentle-ai.png)](https://github.com/Gentleman-Programming/gentle-ai)

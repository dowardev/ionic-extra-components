# AGENTS.md

> Operational rules and conventions for the AI agent working on this monorepo.
> For humans with questions about the project: see [README.md](README.md).
> For deployments and publishing: see [DEPLOY.md](DEPLOY.md).

## Global rules

| Rule | Explanation |
|---|---|
| **No commits** | Unless explicitly requested by the user. This **overrides** any skill that suggests committing. |
| **No `ion-page`, `ion-header`, `ion-content`** | Library components are reusable. Those elements belong to the consuming app. |
| **Import Ionic explicitly** | Every component must import the Ionic components it uses in its `<script setup>`. |
| **Ionic-first layout** | Prefer `ion-grid`/`ion-row`/`ion-col`, `ion-list`/`ion-item`, `ion-card` and CSS utilities (`ion-padding-*`, `ion-text-*`) over `<div>` with manual styles. |

## Vue / TypeScript conventions

### Named parameters

All functions receive a single `params` object and destructure at the top:

```ts
function myFunction(params: { name: string; age: number }) {
  const { name, age } = params
}
```

### Numbered `<script setup>` structure

Components **must** follow this order, with numbered comments:

```ts
// 1. Imports (vue/ionicons/ionic)
// 2. Composable imports
// 3. Child components
// 4. Types (import type only)
// 5. Props & Emits
// 6. Vars & const
// 7. Watch
// 8. Computed
// 9. Lifecycle
// 10. Functions (named parameters pattern)
```

- Empty sections are omitted (but the next number stays the same).
- Ionic imports go in section 1, never in section 4.

### File naming

| Type | Convention | Example |
|---|---|---|
| Vue component | `PascalCase.vue` | `CardAlert.vue` |
| Composable | `use<Name>.ts` | `useElementList.ts` |
| Public types | `PascalCase` | `CardAlertProps` |

## Version phase conventions

Package phase (`alfa` | `beta` | `rc` | `stable`) is determined by SemVer prerelease tags:

| Prerelease tag | Phase | Example version |
|---|---|---|
| `-alpha` or `-a` | alfa | `1.0.0-alpha.2`, `0.16.0-a.1` |
| `-beta` or `-b` | beta | `1.0.0-beta.1`, `0.15.0` (major<1) |
| `-rc`, `-pre`, `-next`, `-dev` | rc | `1.0.0-rc.3`, `3.0.0-dev.1` |
| No tag, major ≥ 1 | stable | `1.0.0`, `2.5.3` |
| No tag, major < 1 | beta | `0.15.0` |

Detection lives in `apps/docs/scripts/fetch-package-versions.mjs` (`getPhase`).
The UI reflects this in `PackageVersionSelector.vue` (trigger chip) and `PackageVersionModal.vue` (list + segment filter).

Phase colors (Ionic colors):
- `danger` → Alfa
- `warning` → Beta
- `success` → RC
- `primary` → Stable

## File index

> Which file to edit for each common task.

| If I want to… | File(s) to edit |
|---|---|
| Create a new component | `packages/vue/src/componentes/vue/MyComponent.vue` + `packages/vue/src/index.ts` (export) |
| Create a new composable | `packages/vue/src/composables/useXxx.ts` + `packages/vue/src/index.ts` (export) |
| Change a component's documentation page | `apps/docs/src/components/` (e.g. `CardAlertComponent.vue`) |
| Add a new route to the website | `apps/docs/src/router/index.ts` |
| Change i18n texts | `apps/docs/i18n.json` (auto-synced with lingo.dev) |
| Change the CI/CD pipeline | `.gitlab-ci.yml` |
| Change Vue package dependencies | `packages/vue/package.json` |
| Change Vue library peer dependencies | `packages/vue/package.json` → `peerDependencies` |
| Change TypeScript configuration | `packages/vue/tsconfig.json` |
| Change build configuration (vite) | `packages/vue/vite.config.ts` |
| Change generated public types | `packages/vue/vite.config.ts` (dts plugin) |
| Use template for new component | `guides/TemplateComponent.vue` |
| Use template for new composable | `guides/TemplateComposable.ts` |

## Code style

- **No añadir comentarios innecesarios** (explicativos, "this function does X", etc.)
- **Excepción**: headers de licencia/copyright (SPDX, GPL, MIT, etc.) en archivos fuente (`.vue`, `.ts`, `.js`, etc.) — se permiten y recomiendan según la licencia del proyecto

## Agent workflow

1. Receive task from user.
2. **Before touching code**, invoke the relevant skill:
   - New feature or behavior change → **brainstorming**
   - Bug → **systematic-debugging**
   - Implementation → **test-driven-development** (if applicable)
3. Check the [file index](#file-index) to know which files to touch.
4. Implement.
5. Verify:
   ```bash
   pnpm lint
   pnpm test:unit
   pnpm build
   ```
6. Do not commit (unless the user asks).

## What's NOT here

| If you need… | Look in… |
|---|---|
| Project introduction, installing as a library, dev commands | [`README.md`](README.md) |
| Deploy process, npm publishing, troubleshooting | [`DEPLOY.md`](DEPLOY.md) |

## Ticket / Issue Policy

NEVER create or edit GitHub issues (or any external issue/ticket) without the user explicitly asking for it. Creating an issue is a mutation an agent must never do on its own initiative — even when a finding, follow-up, or proposal seems obvious. If you think an issue is warranted, propose it in the conversation and ask the user first; only create it after an explicit request. This also covers branch names derived from issues: do not branch off an issue that was not requested.

This rule exists because tickets (unlike code) are project-planning artifacts the user owns: content, priority, and even whether an item deserves a ticket are the user's decisions, not the agent's. The same applies to changelog/package edits that imply a release decision — propose, don't act.

Before creating anything, search for open duplicates first:
  gh issue list --repo dowardev/ionic-extra-components --state open --search "QUERY" --limit 20
If a clear duplicate exists, do NOT create a second one: comment on the existing
issue and ask the user (comment on the existing / create anyway).


## Formato HTML / Vue / Ionic (legibilidad para review)

- Dejá UNA línea en blanco entre cada par de elementos hermanos, en TODOS los niveles de anidación (no solo primer nivel).
- No agregues línea en blanco justo después de la apertura ni justo antes del cierre, solo ENTRE hermanos.

Ejemplo correcto:

```vue
<ion-item>
  <ion-label>Título</ion-label>

  <ion-button>Guardar</ion-button>
</ion-item>
```

Ejemplo incorrecto (sin saltos):

```vue
<ion-item>
  <ion-label>Título</ion-label>
  <ion-button>Guardar</ion-button>
</ion-item>
```


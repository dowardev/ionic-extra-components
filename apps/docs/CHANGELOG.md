# Changelog

<!-- markdownlint-disable MD024 -->

## [Unreleased]

### Added

- **CardExpandOptionsDocPage**: new "Shadow" example section showing the component with and without its shadow, a playground `shadow` toggle, and the prop in the props table; added `en`/`es`/`pt` translations for the new section and prop, plus a `card-expand-shadow` snippet.

### Fixed

- **CardCodeDocPage**: flattened the 7 single-column `<ion-row><ion-col>` example wrappers (multi-column responsive grids left intact) and reset the `ion-card` horizontal margin via `:deep()` so the example cards match the description's width. Vertical margin is preserved so adjacent cards keep their separation.

## 0.9.2 (2026-08-07)

### Changed

- Unified the duplicated `PropCard.vue` and `AnatomyCard.vue` into a single `DocsPropCard.vue` driven by a `variant: 'prop' | 'anatomy'` prop and a data-driven `PropRow[]`, eliminating duplicated scoped styles and making future variants a data change instead of a new component
- Extracted `formatType` from the deleted `PropCard.vue` into `apps/docs/src/utils/formatType.ts` as a pure, importable utility
- Centralized the `AnatomyItem`, `PropsTableItem`, and `DocPropsMenuState` interfaces in `apps/docs/src/types/docProps.ts` (shared by `ComponentDocs.vue` and `ComponentsPage.vue`) and extended them with `PropRow` and `PropRowKind`

### Removed

- `apps/docs/src/components/PropCard.vue` and `apps/docs/src/components/AnatomyCard.vue` (replaced by `DocsPropCard.vue`)
- Unused `hr.style1` rule from `apps/docs/src/theme/variables.css`
- Orphaned `.prop-type`, `.text-muted`, `.prop-header`, and `.prop-name` styles from `ComponentDocs.vue`

### Fixed

- `PropCard.vue:44` — `props` assigned but never used (caused by importing `defineProps` from `vue`, which is a `<script setup>` compiler macro and must not be imported)
- `ComponentsPage.vue:86` — `AnatomyItem` and `PropsTableItem` imported but never used

## 0.9.1 (2026-08-05)

### Added

- Portuguese (pt) translations for the docs site with `pt` locale support in i18n and language switching
- `ComponentNavItem`: accessible sidebar navigation item with active state and `aria-current`
- Split theme into separate `light.css` and `dark.css` files under `theme/files/`

### Changed

- Migrated docs translations from Crowdin to lingo.dev with file-based project configuration
- Improved UI/UX and accessibility of the docs site
- Restyled component intro header and rewrote component descriptions

### Fixed

- Applied `:shadow="false"` and `:border="true"` to all `CardCode` instances across the docs site for visual consistency
- Removed shadow from code cards and fixed language popover reopening
- Fixed stray closing tags and improved semantics, accessibility, and i18n usage across component pages:
  - Keyboard-accessible expandable headers (`aria-expanded`, Enter/Space handlers, chevron icons)
  - Checkbox groups toggled via `@ion-change` instead of click on the wrapping item
  - `prefers-reduced-motion` respected for transition animations
  - Loose `ion-card-header` blocks replaced with semantic headings
  - Removed unnecessary `ion-row`/`ion-col` header wrappers and duplicate toggle labels
  - Removed misleading `checked-color="success"` from non-status toggles
  - i18n keys for component labels and playground placeholders
- Propagated accessible expandable-header patterns to `card-expand` snippets

### Security

- Added `rel="noopener noreferrer"` to external links opened in a new tab

## 0.8.1 (2026-07-29)

### Fixed

- Missing `globals` devDependency causing ESLint to fail (ERR_MODULE_NOT_FOUND)

## 0.8.0 (2026-07-27)

### Added

- **VersionIndicator**: new version indicator component with 4-phase detection (alfa/beta/rc/stable) based on SemVer prerelease tags
- **PackageVersionModal**: version selector modal with segment filter (alfa/beta/rc/stable) and colored phase chips
- **PackageVersionSelector**: trigger chip showing current major version with phase color
- **usePackageStatus**: composable to read version state from generated JSON at build time
- **fetch-package-versions.mjs**: script generating `package-versions.generated.json` with phases and Ionic colors
- ES/EN i18n for version selector texts
- Unit tests for `getPhase` and `compareVersions`

### Fixed

- Correct prerelease ordering (stable > rc > beta > alfa) and short tag equivalence (a=alpha, b=beta)
- Dev-server JSON handling for `package-versions.generated.json`

## 0.7.0 (2026-07-25)

### Added

- Migrated to pnpm monorepo: `packages/{vue,react,angular}` and `apps/docs`
- Reserved `@ionic-extra/react` and `@ionic-extra/angular` placeholders on npm scope
- `vite-plugin-dts` to generate `.d.ts` files during library build
- Root scripts orchestrate via `pnpm --filter` / `pnpm -r`
- Interactive component playground embedded into the docs site
- Header toggle to switch between Playground and Docs views
- Playground controls and preview area stacked vertically
- Sticky Play/Props buttons and sticky segment control
- Docs and demo run in parallel via `concurrently`
- Props menu registered on `ComponentsPage`

### Changed

- Vue package renamed: `ionic-extra-components` → `@dowar/ionic-extra-vue`
- `README.md`, `AGENTS.md`, and `cypress.config.ts` updated to the monorepo structure
- `packages/react` and `packages/angular` marked as `private: true`
- `ComponentsPage` refactored: replaced `v-if` routing with nested `ion-router-outlet`
- `DocsPageLayout` content centered with `max-width: 920px` for better readability
- `docs-main` widened to 860px, sidebar sticky top aligned with toolbar
- Dual-scroll column layout with hidden scrollbar

### Removed

- Standalone `vue-demo` app replaced by embedded playground
- `.superpowers/brainstorm/` removed from version tracking
- `packages/vue/tests/unit/example.spec.ts` removed (tested the demo app, not the library)

### Fixed

- `ComponentDocs` centers only the main content, keeps sidebar at viewport right edge
- Scroll clipping in `ComponentsPage` by removing the `div` wrapper from `ion-split-pane`

## 0.10.2 - 2026-06-29

### Added

- CardCode: `color`, `border`, `shadow`, `prettier-format` props
- CardCode: `#icon` slot for header icon

## 0.10.1 - 2026-06-28

### Added

- AGENTS.md with Vue-specific guidelines, framework support table,
  and code conventions
- guides/TemplateComponent.vue and guides/TemplateComposable.ts
  templates for library development
- .superpowers/brainstorm/ directory for brainstorming history

### Changed

- AGENTS.md updated to clarify multi-framework support
  (Vue, Angular, React)

## 0.10.0 - 2026-06-27

### Added

- CardCode component with syntax highlighting via Prism.js,
  copy-to-clipboard, line numbers, and light/dark theme support
- ListComponent `mode` prop (`"list"` | `"todo"`) to merge
  list and todo behaviors into a single component
- ListComponent input `fill` prop support for ion-input styling

### Changed

- TODOComponent merged into ListComponent; use `mode="todo"`
  instead
- ListComponent input label changed from `position="floating"` to
  `label-placement="floating"` for consistency

### Removed

- TODOComponent.vue removed (replaced by ListComponent with `mode="todo"`)

### Fixed

- Memory leak: clear copy feedback timeout on component unmount
- Unit tests for CardCode component

## 0.9.6 - 2026-06-26

### Fixed

- Remove zoom restriction in viewport meta (WCAG 1.4.4)
- Replace hover-only interactions with click/tap toggle
- Fixed checkbox double-event handling in TODOComponent

### Added

- Add aria-label to all icon-only buttons
- Add prefers-reduced-motion support for animations
- Create design tokens with dark mode support
- Add aria-hidden='true' to decorative icons

## 0.9.5 - 2026-06-25

### Changed

- Extracted shared element list logic into `useElementList` composable

### Fixed

- Fix originalIndex collision bug (use monotonic counter)
- Remove duplicate 'danger' in color union types from ListComponent
- Remove array wrapper from emit('change', ...) in TODOComponent
- Fix getElements() return value (no extra array wrapper)

## 0.9.4 - 2026-06-25

### Changed

- Update peer dependencies: @ionic/vue to ^8.8.12, ionicons to ^8.0.0
- Add vue-router ^5.0.0 as peer dependency

### Fixed

- Fix LoadButton mode prop type (removed invalid empty string)

## 0.9.3 - 2025-02-16

### Removed

- The automatic expand toggle has been removed from the header of
  the expand card options
- The option to invoke the toggleExpand function from outside has
  been removed.

## 0.9.2 - 2025-02-16

### Fixed

- Fixed issue with border prop when creating multiple instances of
  card options expanded component

## 0.9.1 - 2025-02-16

### Added

- Added border solid and border animation to the card options
  expanded component.

## 0.9.0 - 2025-02-14

### Added

- Added Card Options Expand

## 0.8.4 - 2025-02-12

### Fixed

- Minor Fix

## 0.8.3 - 2025-02-12

### Fixed

- Items are not sorted when sharing via prop

## 0.8.2 - 2025-02-12

### Changed

- Crossed out for completed tasks

## 0.8.1 - 2025-02-12

### Added

- TODO Component

## 0.7.0 - 2025-02-12

### Added

- List Component

## 0.6.0 - 2025-02-11

### Added

- Card Expand Options Component

## 0.3.0 - 2025-02-08

### Added

- Added CardAlert.

## 0.2.0 - 2025-02-08

### Added

- Added LoadButton component.

### Fixed

- Fixed several issues related to the library.

## 0.1.0 - 2025-02-07

### Added

- Added LoadButton component.

### Fixed

- Fixed several issues related to the library.

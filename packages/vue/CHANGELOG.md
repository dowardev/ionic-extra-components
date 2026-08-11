# Changelog

## [Unreleased]

### Added

- **CardOptionsExpand**: new `shadow` prop (default `true`) that controls the card box-shadow, mirroring the existing `CardCode` pattern (`::part(native)`).

### Fixed

- **CardOptionsExpand**: expand/contract animation and border-color sync now resolve the native `ion-card` element via `$el`. Previously, when consumers register Ionic components globally (the standard Ionic Vue setup), the template ref returned the component instance and `createAnimation` failed silently — the expand animation and the border-color update broke at runtime.

- **CardCode**: removed `ion-card-content` wrapper that was stacking its padding on top of the `<pre>`'s own padding. Typography is preserved by the existing `.code-wrapper pre` rule.

## 0.16.1 (2026-08-05)

### Fixed

- **CardCode**: `shadow` prop now correctly removes native ion-card box-shadow via `::part(native)`

### Changed

- License changed from GPL-3.0 to GPL-3.0-or-later
- Added LICENSE file to package distribution

## 0.15.0 (2026-07-25)

### Added

- **ButtonAction**: new component for action-style buttons.

### Fixed

- **CardCode**: correctness fixes.

## 0.14.1 (2026-07-08)

### Chores

- Added README.md, homepage, repository, and keywords to package metadata.
- Fixed npm description: now shows full component list.
- Bumped patch version to ensure up-to-date metadata on npm.

## 0.14.0 (2026-07-08)

### ⚠ BREAKING

- **Package rename**: `ionic-extra-components` → `@dowar/ionic-extra-vue`. See
  [MIGRATING.md](./MIGRATING.md) for migration instructions.
- **Repository restructured**: single-package repo → pnpm monorepo with
  per-framework workspaces.

### Features

- **CardCode**: syntax highlighting via highlight.js (conditional import, no
  bundle overhead if unused).
- **CardCode**: Prettier auto-format toggle for JS/TS/CSS/HTML/JSON/PHP/XML.
- **CardCode**: lightbox mode for fullscreen code view.
- **CardCode**: line numbers toggle, copy-to-clipboard, language badge.

### Bug Fixes

- **CardCode**: removed orphaned second `<template>` block (production build
  error).
- **CardCode**: fixed type definition of `border` prop.
- **CardCode**: dynamic prettier import (avoids hard crash when prettier
  language plugin is missing).
- **ListComponent**: removed duplicate `"danger"` key in color union type.
- **core**: `declaration: true` in vite config so `index.d.ts` is emitted
  during build.

### Chores

- Monorepo migration (pnpm workspaces, `packages/vue/`, `apps/docs/`).
- ESLint 9 flat config migration (docs app).
- Migrated lint config for vue package to `.eslintrc.json` (legacy mode).

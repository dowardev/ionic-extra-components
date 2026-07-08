# Migrating from `ionic-extra-components` to `@dowar/ionic-extra-vue`

Version **0.14.0** renames the package from `ionic-extra-components` to
`@dowar/ionic-extra-vue`. This document covers the migration.

---

## Why the rename?

| Before | After |
|---|---|
| `ionic-extra-components` (unscoped) | `@dowar/ionic-extra-vue` (scoped) |
| Single flat package | Monorepo with per-framework packages |
| No version alignment | Same version across all framework packages |

The rename allows future packages (`@ionic-extra/react`, `@ionic-extra/angular`)
without name collisions.

---

## Migration steps

### 1. Uninstall the old package

```bash
npm uninstall ionic-extra-components
# or
pnpm remove ionic-extra-components
```

### 2. Install the new package

```bash
npm install @dowar/ionic-extra-vue
# or
pnpm add @dowar/ionic-extra-vue
```

### 3. Update imports

```diff
- import { CardAlert } from 'ionic-extra-components'
+ import { CardAlert } from '@dowar/ionic-extra-vue'
```

There is no change to the component names, props, emits, or behaviour — only the
import path changes.

---

## What happened to `ionic-extra-components` on npm?

Version **0.13.0** is the final release of the legacy `ionic-extra-components`
package. It has been **deprecated** on npm with a notice pointing to
`@dowar/ionic-extra-vue`. The package will remain installable but will not receive
further updates.

---

## Compatibility notes

- Vue 3.3+ remains required.
- Ionic Vue 8.8.12+ remains required.
- All component APIs (props, emits, slots, CSS custom properties) are
  **identical** between the old and new packages.

If you find any incompatibility, open an issue at
<https://gitlab.com/dowardev/ionic-extra-components/-/issues>.

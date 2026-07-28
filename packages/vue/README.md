# @dowar/ionic-extra-vue

> Set of reusable Vue 3 components for Ionic Framework 8.

> **Beta notice** — This package is in pre-1.0 development. Components and
> APIs may change between minor versions. Use in production at your own
> discretion.

## Installation

```bash
npm install @dowar/ionic-extra-vue
# or
pnpm add @dowar/ionic-extra-vue
```

```vue
<script setup lang="ts">
import { CardAlert } from '@dowar/ionic-extra-vue'
</script>

<template>
  <CardAlert color="primary" title="Hello!" message="Ready to use." />
</template>
```

## Components

| Component | Description |
|---|---|
| `LoadButton` | Button with loading state and expandable message |
| `CardAlert` | Card with icon, title, subtitle and dynamic color |
| `CardOptionsExpand` | Expandable accordion with animated/solid border |
| `CardCode` | Syntax-highlighted code block with copy, line numbers, lightbox |
| `ListComponent` | Editable list with add, edit, delete, reorder, todo mode |

Full documentation: [ionic-components.dowar.xyz](https://ionic-components.dowar.xyz/)

## Version history

See [CHANGELOG.md](./CHANGELOG.md).

## License

GPL-3.0

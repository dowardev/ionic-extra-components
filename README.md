# ionic-extra-components

[![npm version](https://img.shields.io/npm/v/@ionic-extra/vue?style=flat-square)](https://www.npmjs.com/package/@ionic-extra/vue)
[![license](https://img.shields.io/npm/l/ionic-extra-components?style=flat-square)](LICENSE)
[![Ionic Vue](https://img.shields.io/badge/Ionic%2FVue-%5E8.8.12-blue?style=flat-square)](https://ionicframework.com/docs/vue)

> Production-ready components that seamlessly extend Ionic Framework without
> compromising your app's design.

## Packages

| Package | Framework | Status |
| ------- | --------- | ------ |
| [@ionic-extra/vue](./packages/vue) | Ionic/Vue | ✅ Ready |
| [@ionic-extra/react](./packages/react) | Ionic/React | 🚧 Coming soon |
| [@ionic-extra/angular](./packages/angular) | Ionic/Angular | 🚧 Coming soon |

## Features

| Component | Description |
| --------- | ----------- |
| **CardAlert** | Alert cards with customizable colors and modes |
| **CardOptionsExpand** | Expandable card with smooth animations |
| **CardCode** | Syntax-highlighted code blocks with copy-to-clipboard |
| **LoadButton** | Expandable button with loading states |
| **ListComponent** | Interactive list with list and todo modes |

## Install (Vue)

```sh
pnpm add @ionic-extra/vue
npm install @ionic-extra/vue
yarn add @ionic-extra/vue
```

## Documentation

Live examples and full documentation available at:
**[ionic-components.dowar.xyz](https://ionic-components.dowar.xyz)**

## Migration from ionic-extra-components

The package `ionic-extra-components` has been renamed to `@ionic-extra/vue`.
Update your imports:

```diff
- import { CardCode } from 'ionic-extra-components'
+ import { CardCode } from '@ionic-extra/vue'
```

## License

[GPL-3.0](LICENSE)

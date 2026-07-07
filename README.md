# ionic-extra-components

[![npm version](https://img.shields.io/npm/v/@ionic-extra/vue?style=flat-square)](https://www.npmjs.com/package/@ionic-extra/vue)
[![license](https://img.shields.io/npm/l/ionic-extra-components?style=flat-square)](LICENSE)
[![Ionic Vue](https://img.shields.io/badge/Ionic%2FVue-%5E8.8.12-blue?style=flat-square)](https://ionicframework.com/docs/vue)

> Componentes extra para Ionic Framework, empaquetados como librería
> multi-framework y servidos junto con su sitio de documentación oficial.

## Estado de los frameworks

| Framework | Estado |
|-----------|--------|
| Vue 3 | ✅ Habilitado |
| Angular | 🚧 Próximamente |
| React | 🚧 Próximamente |

El módulo Vue se publica en npm como **`@ionic-extra/vue`**.

## Stack técnico

- **pnpm workspaces** (>= 9)
- **Node LTS** + npm 10 (para el pipeline de CI)
- **TypeScript** 5.7
- **Vue** 3.5 / **Ionic Vue** 8.8.12 / **vue-router** 5
- **Vite** 6 para la app de docs, Vite 5 para la librería

## Componentes

| Componente | Descripción |
| ---------- | ----------- |
| **CardAlert** | Tarjetas de alerta con colores y modos personalizables |
| **CardCode** | Bloques de código con resaltado de sintaxis (highlight.js), formato con Prettier, lightbox, números de línea y copia al portapapeles |
| **CardOptionsExpand** | Tarjeta expandible con animaciones suaves |
| **ListComponent** | Lista interactiva con modo lista y modo todo |
| **LoadButton** | Botón expandible con estados de carga |

## Estructura del repositorio

```
ionic-extra-components/
├── packages/
│   ├── vue/          → @ionic-extra/vue       (librería publicable)
│   ├── react/        → @ionic-extra/react     (placeholder)
│   └── angular/      → @ionic-extra/angular   (placeholder)
├── apps/
│   └── docs/         → sitio público en ionic-components.dowar.xyz
├── docs/superpowers/ → especificaciones y planes de desarrollo
└── guides/           → plantillas para nuevos componentes
```

## Inicio rápido

```bash
git clone git@gitlab.com:dowardev/ionic-extra-components.git
cd ionic-extra-components
pnpm install
```

### Ver la web de documentación en local

```bash
pnpm dev
# → http://localhost:5173
```

### Build de producción (paquete + web)

```bash
pnpm build
```

### Tests unitarios

```bash
pnpm test:unit
```

## Cómo usar `@ionic-extra/vue` en tu proyecto

```bash
pnpm add @ionic-extra/vue
```

Ejemplo con CardAlert:

```vue
<template>
  <CardAlert color="primary" border>
    <template #icon>
      <ion-icon :icon="alertOutline" />
    </template>
    <template #title>Hola</template>
    <template #content>Mundo</template>
  </CardAlert>
</template>

<script setup lang="ts">
import { CardAlert } from '@ionic-extra/vue'
import { alertOutline } from 'ionicons/icons'
</script>
```

Componentes disponibles: `CardAlert`, `CardCode`, `CardOptionsExpand`,
`ListComponent`, `LoadButton`.

## Sitio de documentación

El sitio público vive en [`apps/docs/`](apps/docs/) y se sirve en
**[ionic-components.dowar.xyz](https://ionic-components.dowar.xyz/)**.

Está construido con el mismo stack que la librería (Ionic + Vue 3) y consume
`@ionic-extra/vue` directamente desde el workspace (`workspace:*`),
garantizando que la documentación siempre coincide con el código publicado.

Para instrucciones de despliegue, ver [`DEPLOY.md`](DEPLOY.md).

## Cómo contribuir

1. Crea una rama desde `master`.
2. Sigue las convenciones de [`AGENTS.md`](AGENTS.md):
   - TypeScript con parámetros nombrados
   - Componentes Vue sin `<ion-page>`/`<ion-header>`/`<ion-content>`
   - Layout con utilidades de Ionic
3. Antes de abrir un PR:
   ```bash
   pnpm build
   pnpm test:unit
   pnpm lint
   ```
4. Nunca commitees secretos ni llaves.

## Convenciones de código

Ver [`AGENTS.md`](AGENTS.md) para las reglas completas.

## Licencia

[GPL-3.0](LICENSE)

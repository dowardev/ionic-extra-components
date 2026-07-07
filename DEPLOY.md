# Despliegue (Deploy)

Esta guía cubre el proceso de publicación de la página de documentación
(`apps/docs/`) y la publicación de la librería npm (`@ionic-extra/vue`).

## 1. Visión general

El sitio público se sirve desde un hosting compartido en
`195.179.236.189:65002`, raíz:
`/home/u902881280/public_html/subdomains/ionic-components/`.

El pipeline está definido en [`.gitlab-ci.yml`](.gitlab-ci.yml) con tres
etapas:

1. **build** — instala dependencias, compila `@ionic-extra/vue` y
   `apps/docs`, deja `apps/docs/dist/` como artefacto.
2. **package** — crea `dist.tar.gz` a partir del `dist/` anterior.
3. **deploy** — sube `dist.tar.gz` por SCP al servidor y lo extrae en la
   carpeta de destino vía SSH.

## 2. Pre-requisitos

### Variables en GitLab CI (Settings → CI/CD → Variables)

- `SSH_PRIVATE_KEY`: llave SSH privada con acceso al servidor destino.

### Local (para deployments manuales)

- acceso SSH al servidor con la llave configurada
- `tar`, `scp` y `pnpm` instalados

## 3. Despliegue automático

Push a la rama `master` dispara el pipeline:

```bash
git push origin master
```

El pipeline corre en orden: build → package → deploy. Puedes seguirlo en
GitLab → CI/CD → Pipelines.

### Si falla

- **build**: revisar `pnpm install` y los logs de `vue-tsc`.
- **package**: el artefacto `dist/` no se generó; revisar el job anterior.
- **deploy**: problema de SSH. Revisar que `SSH_PRIVATE_KEY` siga válida.

## 4. Despliegue manual

```bash
# desde la raíz del monorepo
pnpm install --frozen-lockfile
pnpm --filter @ionic-extra/vue build
pnpm --filter @ionic-extra/docs build

cd apps/docs && tar czvf ../../dist.tar.gz -C dist .
cd ../..

scp -P 65002 dist.tar.gz \
  u902881280@195.179.236.189:/home/u902881280/public_html/subdomains/ionic-components

ssh -p 65002 u902881280@195.179.236.189 \
  'cd /home/u902881280/public_html/subdomains/ionic-components && tar xzvf dist.tar.gz'

rm dist.tar.gz
```

## 5. Publicar nueva versión de `@ionic-extra/vue` en npm

Esto es independiente del deploy web.

### Requisitos

- cuenta npm con permisos de publish sobre `@ionic-extra/vue`
- `pnpm login` o `NPM_TOKEN` configurado

### Flujo

```bash
# 1. Bump de versión
cd packages/vue
pnpm version patch   # o minor / major

# 2. Build
pnpm --filter @ionic-extra/vue build

# 3. Tests
pnpm --filter @ionic-extra/vue test:unit

# 4. Publish
pnpm --filter @ionic-extra/vue publish

# 5. Push commit + tag
git push && git push --tags
```

### Pre-flight

Antes de publicar:

- el changelog o `git log` muestra los cambios incluidos
- los nuevos props/atributos están documentados en `apps/docs/`
- las peer-dependencies (`@ionic/vue`, `vue`, `vue-router`, `ionicons`)
  siguen siendo compatibles

## 6. Rollback

El último build bueno está disponible como artefacto en GitLab:
CI/CD → Pipelines → build exitoso → descargar `dist.tar.gz`.

Para restaurar:

1. Descarga el `dist.tar.gz` del build anterior.
2. Súbelo manualmente con los comandos de la sección 4.

## 7. Troubleshooting

| Problema | Causa probable | Solución |
|----------|---------------|----------|
| `Permission denied (publickey)` en deploy | `SSH_PRIVATE_KEY` no válida | Regenerar llave, actualizar en GitLab Variables |
| `No space left on device` en servidor | Disco lleno | Conectar por SSH y limpiar archivos temporales |
| `tsconfig include vacío` al hacer build | Conflicto de merge | Restaurar `apps/docs/tsconfig.json` con `include: ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue"]` |
| `@ionic/vue peer dep mismatch` | Versión desactualizada | Alinear `apps/docs/package.json` a `^8.8.12` |
| Sitio no refleja cambios | Caché del navegador | Ctrl+Shift+R o ventana de incógnito |
| `pnpm install` falla | Lockfile desactualizado | Borrar `node_modules` y regenerar con `pnpm install` |

## 8. Archivos relevantes

- [`.gitlab-ci.yml`](.gitlab-ci.yml) — definición del pipeline
- [`apps/docs/package.json`](apps/docs/package.json) — dependencias del sitio
- [`packages/vue/package.json`](packages/vue/package.json) — definición del paquete npm

# Deploy

> How to publish the documentation site and the npm packages in this monorepo.

---

## 🟢 Executive summary

- **Website** → every `push` to `master` triggers an automated GitLab pipeline
  that builds, packages and uploads files to the server.
- **npm packages** → published **manually** from your local terminal
  (independent from the website deploy).

```
Push to master
     │
     ▼
  ┌──────┐   ┌─────────┐   ┌────────┐
  │ build │ → │ package │ → │ deploy │ → Server
  └──────┘   └─────────┘   └────────┘
                                    ↘ User visits ionic-components.dowar.xyz
```

---

## 🔵 Prerequisites

### Human

| Requirement | Where to configure |
|---|---|
| Server private SSH key | GitLab → Settings → CI/CD → Variables (`SSH_PRIVATE_KEY`) |
| npm account with publish access on `@dowar` | [npmjs.com](https://npmjs.com) |

### Local tools

- Node LTS
- pnpm >= 9
- `tar`, `scp`, `ssh` installed

### Quick glossary

| Term | Meaning |
|---|---|
| Pipeline | Sequence of automated steps (build → package → deploy) |
| SSH / SCP | Secure protocols to transfer files to a remote server |
| Artifact | File or folder produced by a CI job, reusable later |
| Peer dependency | A dependency that the project expects **you** to install yourself |
| Lockfile | File (`pnpm-lock.yaml`) that locks exact dependency versions |

---

## 🔵 Automated deploy (CI/CD)

Every push to `master` runs the pipeline defined in
[`.gitlab-ci.yml`](.gitlab-ci.yml).

### Stages

| Stage | What it does | Approximate duration |
|---|---|---|
| **build** | `pnpm install`, compiles Vue package and docs app | 1–2 min |
| **package** | Compresses `apps/docs/dist/` into `dist.tar.gz` | < 10 s |
| **deploy** | Sends `.tar.gz` to the server and extracts it | < 15 s |

### How to follow

1. Go to GitLab → **CI/CD → Pipelines**.
2. Select the latest pipeline.
3. Each job should be green ✅.
4. Visit <https://ionic-components.dowar.xyz/> to confirm changes.

---

## 🔴 Deprecating the legacy package

When a package is renamed (e.g. `ionic-extra-components` → `@dowar/ionic-extra-vue`),
the old name must be deprecated on npm so users see a migration notice.

### Steps

```bash
# After publishing the new package, deprecate the old one:
npm deprecate ionic-extra-components \
  "⚠️ This package has been renamed to @dowar/ionic-extra-vue. See https://gitlab.com/dowardev/ionic-extra-components for migration instructions."
```

### Verify

```bash
npm view ionic-extra-components
# Should show the deprecation message under "deprecated"
```

---

## 🟠 Manual deploy (if CI fails)

Useful when CI fails or you need to restore a previous version.

Get the connection values from [`.gitlab-ci.yml`](.gitlab-ci.yml)
(not included here for security).

### Steps

```bash
# 1. Install dependencies (monorepo root)
pnpm install --frozen-lockfile

# 2. Build Vue package + docs
pnpm -r build

# 3. Compress the docs build
cd apps/docs && tar czvf ../../dist.tar.gz -C dist .
cd ../..

# 4. Upload to server
scp -P <PORT> dist.tar.gz <USER>@<HOST>:<DEST_PATH_TMP>

# 5. Extract on server
ssh -p <PORT> <USER>@<HOST> \
  'cd <DEST_PATH> && tar xzvf <DEST_PATH_TMP>/dist.tar.gz'

# 6. Clean up
rm dist.tar.gz
```

### Manual deploy checklist

- [ ] SSH access to server verified (`ssh -p <PORT> <USER>@<HOST>`).
- [ ] `pnpm install --frozen-lockfile` runs without errors.
- [ ] `pnpm -r build` finishes without errors.
- [ ] `dist.tar.gz` was generated.
- [ ] `scp` completed (no `Permission denied`).
- [ ] `ssh` + `tar` executed without errors.
- [ ] Site accessible at <https://ionic-components.dowar.xyz/>.

---

## 🟣 Publishing a new npm package version

This is **independent** from the website deploy. Only applies to publishable
packages in `packages/<framework>/`.

| Package | Status |
|---|---|
| `@dowar/ionic-extra-vue` | ✅ Active |
| `@dowar/ionic-extra-angular` | 🚧 Coming soon |
| `@dowar/ionic-extra-react` | 🚧 Coming soon |

### Requirements

- **Authenticate with npm** (choose one):

  ```bash
  # Option A: interactive login (local)
  pnpm login
  # prompts for username / password / email

  # Option B: token for CI or automated scripts
  # 1) Generate a token at https://www.npmjs.com/settings/<username>/tokens
  # 2) Export it before publishing:
  export NPM_TOKEN=your_token_here
  ```

  > **Tip:** `pnpm login` is enough if you publish from your machine.
  > `NPM_TOKEN` is used in GitLab CI to avoid exposing credentials.

### Steps

```bash
# 1.
cd packages/<framework>

# 2. Build
pnpm --filter @dowar/ionic-extra-<framework> build

# 3. Run tests
pnpm --filter @dowar/ionic-extra-<framework> test:unit

# 4. Publish (npm prints the published version, e.g. @dowar/ionic-extra-vue@0.15.0)
pnpm --filter @dowar/ionic-extra-<framework> publish
```

### npm publish checklist

- [ ] Local build succeeds.
- [ ] Unit tests pass.
- [ ] `pnpm publish` succeeds.
- [ ] (If applicable) Legacy package deprecated: `npm deprecate <legacy-name> <message>`.

---

## 🔴 Troubleshooting

| 🔴 | Problem | Likely cause | Solution |
|---|---|---|---|
| 🔴 | `Permission denied (publickey)` during deploy | `SSH_PRIVATE_KEY` invalid or expired | Regenerate key, update in GitLab → Settings → CI/CD → Variables |
| 🔴 | `No space left on device` on server | Disk full | SSH into server and clean temp files |
| 🟠 | `tsconfig include` empty during build | Merge conflict in `tsconfig.json` | Restore with `include: ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue"]` |
| 🟠 | `@ionic/vue peer dep mismatch` | Outdated Ionic version | Align `apps/docs/package.json` to `^8.8.12` |
| 🟡 | Site doesn't reflect changes | Browser cache | `Ctrl+Shift+R` or incognito window |
| 🟡 | `pnpm install` fails | Outdated lockfile | Delete `node_modules` and regenerate with `pnpm install` |

---

## 🔴 Rollback

1. Go to GitLab → **CI/CD → Pipelines**.
2. Find a previous **green** pipeline.
3. Download the `dist.tar.gz` artifact from that pipeline.
4. Follow the steps in the **[Manual deploy](#manual-deploy-if-ci-fails)** section
   using that file.

---

## 📚 Reference files

| File | Content |
|---|---|
| [`.gitlab-ci.yml`](.gitlab-ci.yml) | Full CI/CD pipeline definition |
| [`packages/vue/package.json`](packages/vue/package.json) | `@dowar/ionic-extra-vue` — dependencies and scripts |
| [`packages/react/package.json`](packages/react/package.json) | `@dowar/ionic-extra-react` — placeholder |
| [`packages/angular/package.json`](packages/angular/package.json) | `@dowar/ionic-extra-angular` — placeholder |
| [`apps/docs/package.json`](apps/docs/package.json) | Documentation site |
| [`README.md`](README.md) | Project introduction (for consumers and contributors) |

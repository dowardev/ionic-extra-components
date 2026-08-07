# Deploy

> How to publish the documentation site and the npm packages in this monorepo.

---

## 🟢 Executive summary

- **Website** → pushing a **semver tag** (e.g. `v0.8.1`, `v1.0.0-rc.1`)
  triggers an automated GitLab pipeline that builds, packages and uploads
  files to the server.
- **npm packages** → published **manually** from your local terminal
  (independent from the website deploy).

```
git tag v0.8.1 && git push origin v0.8.1
                │
                ▼
          ┌──────────┐
          │ pipeline │
          └────┬─────┘
               │
        ┌──────┴──────┐
        ▼              ▼
  ┌─────────┐   ┌──────────┐
  │  build  │ → │ package  │
  └─────────┘   └────┬─────┘
                     ▼
                ┌────────┐
                │ deploy │ → Server
                └────────┘
                          ↘ User visits ionic-components.dowar.xyz
```

---

## 🔵 Prerequisites

### GitLab CI/CD variables

| Variable | Purpose |
|---|---|
| `SSH_PRIVATE_KEY` | Private SSH key — auth to deploy server |
| `SSH_KNOWN_HOSTS` | SSH host fingerprint line. Get with: `ssh-keyscan -p <port> <host>` |
| `DEPLOY_HOST` | Server hostname or IP |
| `DEPLOY_PORT` | SSH port |
| `DEPLOY_USER` | SSH user |
| `DEPLOY_PATH` | Remote path where site files are extracted |
| `HEALTHCHECK_URL` | Public URL checked after deploy by the `post-deploy` job |

> **Security:** Real values are not committed to the repo. Configure each variable in GitLab → Settings → CI/CD → Variables with the actual values for your deploy server.
> Mark `SSH_PRIVATE_KEY` and `SSH_KNOWN_HOSTS` as **Masked**.

### npm

| Requirement | Where to configure |
|---|---|
| npm account with publish access on `@dowar` | [npmjs.com](https://npmjs.com) |

### Local tools

- Node LTS
- pnpm >= 9
- `tar`, `scp`, `ssh` installed

### Local config

- **`.env`** (gitignored, copy from `.env.example`) — holds `LINGODOTDEV_API_KEY` for i18n and `DEPLOY_HOST`/`DEPLOY_PORT`/`DEPLOY_USER`/`DEPLOY_PATH` for manual deploy

**Variable roles** (values are NOT committed — get them from a maintainer or GitLab CI/CD Variables):

| Variable | Purpose |
|---|---|
| `LINGODOTDEV_API_KEY` | Your Lingo.dev API key for i18n translations |
| `DEPLOY_HOST` | SSH hostname/IP of the deploy server |
| `DEPLOY_PORT` | SSH port on the deploy server |
| `DEPLOY_USER` | SSH username on the deploy server |
| `DEPLOY_PATH` | Remote directory where site files are extracted |

> **Security:** Real server connection values must never be committed to the repo. They live in your local `.env` (gitignored) and in GitLab CI/CD Variables (server-side secrets).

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

Pushing a **semver tag** (`v<major>.<minor>.<patch>`, optionally with
`-alpha.N`, `-beta.N`, or `-rc.N`) runs the pipeline defined in
[`.gitlab-ci.yml`](.gitlab-ci.yml).

### Stages

| Stage | What it does | Approximate duration |
|---|---|---|---|
| **build_docs** | `pnpm install`, compiles Vue package + docs app | 1–2 min |
| **package_docs** | Compresses `apps/docs/dist/` into `dist.tar.gz` | < 10 s |
| **deploy_docs** | Sends `.tar.gz` to the server and extracts it | < 15 s |

### How to trigger and follow

1. Create and push a tag: `git tag v0.8.1 && git push origin v0.8.1`
2. Go to GitLab → **CI/CD → Pipelines** (a new pipeline appears).
3. Select the pipeline; each job should be green ✅.
4. Visit <https://ionic-components.dowar.xyz/> to confirm changes.

### Validation deploys (dryrun)

To exercise the GitLab CI pipeline end-to-end against the real server without
polluting the release history, push a tag with the `-dryrun.N` suffix:

```bash
git tag -a v0.0.0-dryrun.1 -m "dryrun: validate CI changes against server"
git push origin v0.0.0-dryrun.1
# ... watch pipeline, verify behaviour ...
git tag -d v0.0.0-dryrun.1
git push origin :refs/tags/v0.0.0-dryrun.1
```

The pipeline accepts `vX.Y.Z`, `vX.Y.Z-alpha.N`, `vX.Y.Z-beta.N`,
`vX.Y.Z-rc.N`, and `vX.Y.Z-dryrun.N`. Anything else is ignored.

⚠️ **Important:** `dryrun` tags trigger the full pipeline including the docs
deploy, but they never publish the npm package (`@dowar/ionic-extra-vue`).
npm publishing is manual — see [Publishing a new npm package version](#-publishing-a-new-npm-package-version).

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

### Option A: Automated script (recommended)

Reads connection variables from `.env` (copy `.env.example` and fill in):

```bash
./scripts/deploy-docs.sh              # full deploy with checks
./scripts/deploy-docs.sh --skip-checks # skip lint + tests (hotfix only)
```

> **Variable values:** see [Local config](#local-config) for the purpose of each deploy variable. The script itself expects `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`, `DEPLOY_PATH` to be set in `.env` — it exits with an error if any is missing.
>
> **Why fewer variables than CI/CD?** The local script relies on your local environment: SSH keys in `~/.ssh/` (or your agent) and the server fingerprint already in `~/.ssh/known_hosts`. GitLab CI/CD runners have no such state, so the pipeline needs `SSH_PRIVATE_KEY` and `SSH_KNOWN_HOSTS` injected as variables. The script also skips the `HEALTHCHECK_URL` post-deploy check that the pipeline's `post-deploy` job runs.
>
> **Pre-deploy checks:** by default the script runs `pnpm lint` + `pnpm test:unit` (parity with the CI/CD `lint` and `test` stages). If any check fails, the deploy is aborted. Pass `--skip-checks` to bypass both checks (use only for urgent hotfixes when you've already validated locally).

The script then:
1. `pnpm install --frozen-lockfile`
2. `pnpm -r lint` (unless `--skip-checks`) — runs in all workspaces
3. `pnpm -r test:unit --run` (unless `--skip-checks`) — runs vitest in run-once mode
4. `pnpm -r build` (Vue package + docs app)
5. Compresses `apps/docs/dist/` to `dist.tar.gz`
6. `scp` uploads to server
7. `ssh` extracts on server
8. Cleans up local artifact
9. Compares local vue package version against npm and prints a reminder at the end if needed

> **Why all workspaces?** `apps/docs` imports `@dowar/ionic-extra-vue` as a workspace dependency. If the Vue package fails lint/test, the docs build fails too. Same approach as the CI/CD pipeline (`pnpm lint` and `pnpm test:unit` root scripts call `pnpm -r ...`).
>
> **Why `--run` on vitest?** Without `--run`, vitest enters watch mode (TTY detection) and the script never proceeds past the test stage. `--run` forces run-once-and-exit behavior, matching how GitLab CI runs vitest (non-TTY).

### Vue package version check

Before deploying, the script reads `packages/vue/package.json` and compares it to the version currently published on npm (`@dowar/ionic-extra-vue`):

| Result | What it means | Action |
|---|---|---|
| `local == npm` | Nothing to publish | Silent |
| `local > npm` | Vue package has changes not yet published | **Reminder at end** — non-blocking. Docs deploy is still valid. |
| `local < npm` | Local is behind npm (unusual) | Warning at end — check git status |
| `npm unreachable` or `package not published` | Can't verify | Strong warning at start + end |

The check is **never blocking** — docs-only deploys are valid (translations, copy fixes, dependency bumps, etc.) and shouldn't require a vue package publish. The reminder helps you catch the case where you intended to publish but forgot.

### Option B: Step-by-step (fallback / understanding)

Get the connection values from the GitLab CI/CD variables
(`DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`, `DEPLOY_PATH`).

```bash
# 1. Install dependencies (monorepo root)
pnpm install --frozen-lockfile

# 2. Build Vue package + docs (docs importa la lib desde el workspace, necesita los tipos)
pnpm -r build

# 3. Compress the docs build
cd apps/docs && tar czvf ../../dist.tar.gz -C dist .
cd ../..

# 4. Upload to server (replace with values from GitLab Settings → CI/CD → Variables)
DEPLOY_PORT=<port> DEPLOY_USER=<user> DEPLOY_HOST=<host> DEPLOY_PATH=<path>
scp -P "$DEPLOY_PORT" dist.tar.gz "$DEPLOY_USER@$DEPLOY_HOST:$DEPLOY_PATH"

# 5. Extract on server
ssh -p "$DEPLOY_PORT" "$DEPLOY_USER@$DEPLOY_HOST" \
  "cd $DEPLOY_PATH && tar xzvf dist.tar.gz"

# 6. Clean up
rm dist.tar.gz
```

### Manual deploy checklist

- [ ] Connection variables (`DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`, `DEPLOY_PATH`) obtained from GitLab CI/CD settings.
- [ ] SSH access to server verified (`ssh -p "$DEPLOY_PORT" "$DEPLOY_USER@$DEPLOY_HOST"`).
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

## 🌐 i18n workflow (lingo.dev)

The docs site (`apps/docs/`) is translated with [lingo.dev](https://lingo.dev).
Source strings live in **Spanish** (`apps/docs/i18n/es.json`) and the AI
localization engine translates them into the target locales (`en.json`,
`pt.json`, …).

### Config

| File | Purpose |
|---|---|
| [`apps/docs/i18n.json`](apps/docs/i18n.json) | Lingo.dev config (committed). Source `es`, targets `en`/`pt`, bucket `i18n/[locale].json` |
| `.env` / `.env.example` | Local secrets (gitignored) / template. Holds `LINGODOTDEV_API_KEY` (i18n) and `DEPLOY_HOST`/`DEPLOY_PORT`/`DEPLOY_USER`/`DEPLOY_PATH` (manual deploy) |
| `apps/docs/i18n.lock` | Checksums generated by lingo.dev to track which strings are already translated |

The config is **committed** to the repo but the API key is **never stored**
in it. The CLI reads `LINGODOTDEV_API_KEY` from the local `.env` file
(gitignored).

### One-time setup

1. **Account**: create a free account at [lingo.dev](https://lingo.dev)
   (Sandbox plan is enough for this project).
2. **API key**: Lingo.dev → Settings → API keys → Create. Copy the key.
3. **Set the key locally**: copy `.env.example` to `.env` and fill in the key **and deploy variables** (get the deploy values from a maintainer or GitLab → Settings → CI/CD → Variables — see [Local config](#local-config)):
   ```bash
   cp .env.example .env
   # edit .env and set:
   # LINGODOTDEV_API_KEY=your_key_here
   # DEPLOY_HOST=...
   # DEPLOY_PORT=...
   # DEPLOY_USER=...
   # DEPLOY_PATH=...
   ```
   The CLI reads `.env` automatically. Never paste the key into the repo or
   chat.
4. **Create an engine** in the Lingo.dev dashboard (Engines → Create) with
   source `es` and the target locales you want, and keep it **enabled**.

### Sync workflow

```bash
# From apps/docs/ — translate all new/changed strings (es → en, pt, …)
npx lingo.dev i18n

# If a translation is missing/empty, force reprocessing everything
npx lingo.dev i18n --force
```

The CLI only processes strings that changed since the last run (tracked in
`i18n.lock`); use `--force` to re-translate everything.

### Adding a new string (word/phrase)

1. Add the key + Spanish text to `apps/docs/i18n/es.json` (source of truth).
2. Run `npx lingo.dev i18n` from `apps/docs/` — the AI translates it into all
   target locales automatically.
3. Optionally review the generated strings in `en.json` / `pt.json`.

### Adding a new language

1. Add the locale to `apps/docs/i18n.json` → `locale.targets` (e.g. `"fr"`).
2. Run `npx lingo.dev i18n` — lingo.dev creates the new locale file
   (`fr.json`).
3. To serve it in the app, register it in `apps/docs/src/main.ts`:
   ```ts
   import fr from "./i18n/fr.json"
   createI18n({ locale: "es", fallbackLocale: "en", messages: { en, es, fr } })
   ```
   and add the language to the docs language selector
   (`apps/docs/src/components/DocsPageLayout.vue`).

> Commits must never contain the API key. It lives only in the gitignored
> `.env` as `LINGODOTDEV_API_KEY`.

---

## 🔴 Troubleshooting

| 🔴 | Problem | Likely cause | Solution |
|---|---|---|---|
| 🔴 | `Permission denied (publickey)` during deploy | `SSH_PRIVATE_KEY` invalid or expired | Regenerate key, update in GitLab → Settings → CI/CD → Variables |
| 🔴 | Deploy step uses `DEPLOY_HOST`, `DEPLOY_PORT`, etc. but job fails with empty values | GitLab CI/CD variables not configured | Go to Settings → CI/CD → Variables and add all variables listed in [Prerequisites](#gitlab-ci-cd-variables) |
| 🔴 | `No space left on device` on server | Disk full | SSH into server and clean temp files |
| 🔴 | `Bad port ''` or `Bad port '$DEPLOY_PORT'` during deploy | Variable value reached the job empty or as literal `$VAR` | Verify the variable in Settings → CI/CD → Variables is set correctly and `.gitlab-ci.yml` has no `variables:` block re-declaring it with `"$VAR"` literals |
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
| [`apps/docs/i18n.json`](apps/docs/i18n.json) | Lingo.dev i18n config (see [i18n workflow](#i18n-workflow-lingodev)) |

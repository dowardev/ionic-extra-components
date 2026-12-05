# Deploy

> How to publish the documentation site and the npm packages in this monorepo.

---

## 🟢 Executive summary

- **Official deploy** → pushing a **semver tag** (e.g. `v0.16.1`, `v1.0.0-rc.1`)
  triggers the GitHub Actions pipeline, which builds, publishes the npm package
  and uploads the documentation to the server.
- **Fast path (auxiliary)** → `scripts/deploy/deploy.sh` is a local shortcut to
  try a fix in production without waiting for the tag pipeline. Whatever is
  tried that way has to go through the CI/CD afterwards.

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

### GitHub Actions configuration

Configure the deploy credentials and the server coordinates in **GitHub → Settings
→ Secrets and variables → Actions**. The exact names and their purpose are
documented in [`CI_TEMPLATE.md`](CI_TEMPLATE.md).

| Kind | Purpose |
|---|---|
| Repository secret | Private SSH key used to authenticate against the deploy server |
| Repository secret | SSH host fingerprint line, captured once with `ssh-keyscan -p <port> <host>` |
| Repository secret | npm publish credential (fallback when trusted publishing is not configured) |
| Repository variable | Server hostname or IP |
| Repository variable | SSH port |
| Repository variable | SSH user |
| Repository variable | Remote path where the site files are extracted |
| Repository variable | Public URL checked after the deploy |

> **Security:** Real values are not committed to the repo. Mark the SSH ones as **Masked**.
>
> The host fingerprint is captured once, locally, and stored as a whole line.
> Never call `ssh-keyscan` inside the pipeline (MITM risk). The preflight script
> fails if the stored entry does not match the server and port.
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

**Variable roles** (values are NOT committed — get them from a maintainer or the GitHub Actions repository variables):

| Variable | Purpose |
|---|---|
| `LINGODOTDEV_API_KEY` | Your Lingo.dev API key for i18n translations |
| `DEPLOY_HOST` | SSH hostname/IP of the deploy server |
| `DEPLOY_PORT` | SSH port on the deploy server |
| `DEPLOY_USER` | SSH username on the deploy server |
| `DEPLOY_PATH` | Remote directory where site files are extracted |

> **Security:** Real server connection values must never be committed to the repo. They live in your local `.env` (gitignored) and in the GitHub Actions repository secrets.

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
[`.github/workflows/release.yml`](.github/workflows/release.yml).

### Jobs

| Job | What it does | When |
|---|---|---|
| **release_gate** | Validates the tag against the semver rule | every run |
| **lint** | `pnpm lint` over every workspace | PR and tag |
| **test** | `pnpm test:unit` over every workspace | PR and tag |
| **build** | Builds the npm package and the docs site, uploads the artifact | PR and tag |
| **ssh_preflight** | Checks the deploy key against the server | tag and manual run |
| **workflow_scripts** | Runs the preflight script test suite | tag and manual run |
| **publish_npm** | Publishes `@dowar/ionic-extra-vue` from the built artifact | tag only |
| **deploy_docs** | Sends the docs build to the server and extracts it | tag only |
| **rollback** | Redeploys a previous tag | manual run only |

The build artifact flows from **build** to **publish_npm** and **deploy_docs**:
nothing is rebuilt downstream, so what the tests validated is what gets
published and deployed.

### How to trigger and follow

1. Create and push a tag: `git tag v0.16.1 && git push origin v0.16.1`
2. Go to GitHub → **Actions** (a new run appears).
3. Select the run; each job should be green ✅.
4. Visit <https://ionic-components.dowar.xyz/> to confirm changes.

### Validation deploys (dryrun)

To exercise the pipeline end-to-end against the real server without polluting
the release history, push a tag with the `-dryrun.N` suffix:

```bash
git tag -a v0.0.0-dryrun.1 -m "dryrun: validate CI changes against server"
git push origin v0.0.0-dryrun.1
# ... watch the run, verify behaviour ...
git tag -d v0.0.0-dryrun.1
git push origin :refs/tags/v0.0.0-dryrun.1
```

The pipeline accepts `vX.Y.Z`, `vX.Y.Z-alpha.N`, `vX.Y.Z-beta.N`,
`vX.Y.Z-rc.N`, and `vX.Y.Z-dryrun.N`. Anything else is ignored.

⚠️ **Important:** `dryrun` tags trigger the full pipeline including the docs
deploy, but they never publish the npm package (`@dowar/ionic-extra-vue`). The
same applies to the prerelease tags (`-alpha.N`, `-beta.N`, `-rc.N`).

The npm publication only runs on a **stable release tag** (`vX.Y.Z`). The
`release_gate` job exposes two outputs to enforce that:

| Tag | `release` | `stable` | Deploys the docs | Publishes to npm |
|---|---|---|---|---|
| `v0.16.2` | `true` | `true` | yes | **yes** |
| `v0.0.0-dryrun.1` | `true` | `false` | yes | no |
| `v0.17.0-rc.1` | `true` | `false` | yes | no |

So a validation tag exercises the whole pipeline without touching the npm
registry.

### Rollback

The **rollback** job can be started manually from the Actions tab
(**workflow_dispatch**). It accepts a `tag` input — leave it empty to roll back
to the previous release automatically — and redeploys that version.

### Retries

Only an unreachable server is retried (three attempts with exponential
backoff). A rejected key or a changed host key is not retried: retrying cannot
fix either one, and the preflight script says exactly what to correct.
---

## 🔴 Deprecating the legacy package

When a package is renamed (e.g. `ionic-extra-components` → `@dowar/ionic-extra-vue`),
the old name must be deprecated on npm so users see a migration notice.

### Steps

```bash
# After publishing the new package, deprecate the old one:
npm deprecate ionic-extra-components \
  "⚠️ This package has been renamed to @dowar/ionic-extra-vue. See https://github.com/dowardev/ionic-extra-components for migration instructions."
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
> **Why fewer variables than CI/CD?** The local script relies on your local environment: SSH keys in `~/.ssh/` (or your agent) and the server fingerprint already in `~/.ssh/known_hosts`. CI runners have no such state, so the pipeline needs the SSH key and the host fingerprint injected as repository secrets. The script also skips the `HEALTHCHECK_URL` post-deploy check that the pipeline runs.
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
> **Why `--run` on vitest?** Without `--run`, vitest enters watch mode (TTY detection) and the script never proceeds past the test stage. `--run` forces run-once-and-exit behavior, matching how CI runs vitest (non-TTY).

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

Get the connection values from the GitHub Actions repository variables
(`DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`, `DEPLOY_PATH`).

```bash
# 1. Install dependencies (monorepo root)
pnpm install --frozen-lockfile

# 2. Build Vue package + docs (docs importa la lib desde el workspace, necesita los tipos)
pnpm -r build

# 3. Compress the docs build
cd apps/docs && tar czvf ../../dist.tar.gz -C dist .
cd ../..

# 4. Upload to server (replace with the values from GitHub → Settings → Secrets and variables → Actions)
DEPLOY_PORT=<port> DEPLOY_USER=<user> DEPLOY_HOST=<host> DEPLOY_PATH=<path>
scp -P "$DEPLOY_PORT" dist.tar.gz "$DEPLOY_USER@$DEPLOY_HOST:$DEPLOY_PATH"

# 5. Extract on server
ssh -p "$DEPLOY_PORT" "$DEPLOY_USER@$DEPLOY_HOST" \
  "cd $DEPLOY_PATH && tar xzvf dist.tar.gz"

# 6. Clean up
rm dist.tar.gz
```

### Manual deploy checklist

- [ ] Connection variables (`DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_USER`, `DEPLOY_PATH`) obtained from the GitHub Actions repository variables.
- [ ] SSH access to server verified (`ssh -p "$DEPLOY_PORT" "$DEPLOY_USER@$DEPLOY_HOST"`).
- [ ] `pnpm install --frozen-lockfile` runs without errors.
- [ ] `pnpm -r build` finishes without errors.
- [ ] `dist.tar.gz` was generated.
- [ ] `scp` completed (no `Permission denied`).
- [ ] `ssh` + `tar` executed without errors.
- [ ] Site accessible at <https://ionic-components.dowar.xyz/>.

---

## 🟣 Publishing a new npm package version

The npm publication is **part of the pipeline**: the `publish_npm` job runs on
the same release tag that deploys the documentation. Only publishable packages
in `packages/<framework>/` are affected.

| Package | Status |
|---|---|
| `@dowar/ionic-extra-vue` | ✅ Active |
| `@dowar/ionic-extra-angular` | 🚧 Coming soon |
| `@dowar/ionic-extra-react` | 🚧 Coming soon |

### How it works

- The job reuses the artifact built by the `build` job, the same one the tests
  validated. It never recompiles.
- If the version is already in the registry, the publication is skipped.
- The publication carries provenance. The credential is the trusted publisher
  configured on npmjs.com; the registry token kept in the repository is only
  the fallback.
- Without a credential the job **fails** (it never skips in silence): a release
  that has something to publish and no credential has to stay red.

> Only `packages/vue` is published. The root `package.json` still carries the
> old `ionic-extra-components` name, which is deprecated.

### Deprecating a package

```bash
npm deprecate <legacy-name> "<message pointing to the new package>"
```

### npm publish checklist

- [ ] The tag was pushed and the pipeline run is green.
- [ ] The `publish_npm` job ran and published the expected version.
- [ ] (If applicable) Legacy package deprecated: `npm deprecate <legacy-name> <message>`.

---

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
3. **Set the key locally**: copy `.env.example` to `.env` and fill in the key **and deploy variables** (get the deploy values from a maintainer or from GitHub → Settings → Secrets and variables → Actions — see [Local config](#local-config)):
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
| 🔴 | `Permission denied (publickey)` during deploy | `SSH_PRIVATE_KEY` invalid or expired | Regenerate key, update it in GitHub → Settings → Secrets and variables → Actions |
| 🔴 | Deploy step uses `DEPLOY_HOST`, `DEPLOY_PORT`, etc. but job fails with empty values | The GitHub Actions variables are not configured | Go to Settings → Secrets and variables → Actions and add the variables listed in [Prerequisites](#github-actions-configuration) |
| 🔴 | `No space left on device` on server | Disk full | SSH into server and clean temp files |
| 🔴 | `Bad port ''` or `Bad port '$DEPLOY_PORT'` during deploy | Variable value reached the job empty or as literal `$VAR` | Verify the variable in Settings → Secrets and variables → Actions is set correctly and that no `env:` block in the workflow re-declares it with `"$VAR"` literals |
| 🟠 | `tsconfig include` empty during build | Merge conflict in `tsconfig.json` | Restore with `include: ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue"]` |
| 🟠 | `@ionic/vue peer dep mismatch` | Outdated Ionic version | Align `apps/docs/package.json` to `^8.8.12` |
| 🟡 | Site doesn't reflect changes | Browser cache | `Ctrl+Shift+R` or incognito window |
| 🟡 | `pnpm install` fails | Outdated lockfile | Delete `node_modules` and regenerate with `pnpm install` |

---

## 🔴 Rollback

1. Go to GitHub → **Actions** and select the run of the tag to roll back.
2. Find a previous **green** pipeline.
3. Download the `dist.tar.gz` artifact from that pipeline.
4. Follow the steps in the **[Manual deploy](#manual-deploy-if-ci-fails)** section
   using that file.

---

## 📚 Reference files

| File | Content |
|---|---|
| [`.github/workflows/release.yml`](.github/workflows/release.yml) | Full CI/CD pipeline definition |
| [`packages/vue/package.json`](packages/vue/package.json) | `@dowar/ionic-extra-vue` — dependencies and scripts |
| [`packages/react/package.json`](packages/react/package.json) | `@dowar/ionic-extra-react` — placeholder |
| [`packages/angular/package.json`](packages/angular/package.json) | `@dowar/ionic-extra-angular` — placeholder |
| [`apps/docs/package.json`](apps/docs/package.json) | Documentation site |
| [`README.md`](README.md) | Project introduction (for consumers and contributors) |
| [`apps/docs/i18n.json`](apps/docs/i18n.json) | Lingo.dev i18n config (see [i18n workflow](#i18n-workflow-lingodev)) |

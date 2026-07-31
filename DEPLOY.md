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

| Variable | Value | Purpose |
|---|---|---|
| `SSH_PRIVATE_KEY` | Private SSH key | Auth to deploy server |
| `SSH_KNOWN_HOSTS` | Host fingerprint line | Replaces `ssh-keyscan` (MITM risk). Get with: `ssh-keyscan -p 65002 195.179.236.189` and paste the line |
| `DEPLOY_HOST` | `195.179.236.189` | Server hostname or IP |
| `DEPLOY_PORT` | `65002` | SSH port |
| `DEPLOY_USER` | `u902881280` | SSH user |
| `DEPLOY_PATH` | `/home/u902881280/public_html/subdomains/ionic-components` | Remote path for site files |
| `HEALTHCHECK_URL` | `https://ionic-components.dowar.xyz` | Public URL checked after deploy by the `post-deploy` job |

All variables must be configured in **GitLab → Settings → CI/CD → Variables**.
Mark `SSH_PRIVATE_KEY` and `SSH_KNOWN_HOSTS` as **Masked**.

### npm

| Requirement | Where to configure |
|---|---|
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

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## Where things go

Several changelogs, no duplication:

- Package changelogs (`packages/vue/CHANGELOG.md`, `packages/react/CHANGELOG.md`,
  `packages/angular/CHANGELOG.md`, `apps/docs/CHANGELOG.md`) hold the technical
  detail — components, props, internals. Each package versions independently.
- This root file holds the user-facing, cross-package summary of each delivery
  in plain language — never file paths or code internals.

## [Unreleased]

### Changed

- The project now lives on GitHub, and the pipeline that ships it is GitHub
  Actions. Pull requests run the lint, the unit tests and the build; the
  release (documentation deploy and npm publication) happens on a semver tag,
  with a manual rollback available from the Actions tab.
- The npm package is now published by the pipeline itself, on the same release
  tag that deploys the documentation. It reuses the build that the tests
  already validated, skips the publication when that version is already in the
  registry, and publishes with provenance attached. Publishing by hand from a
  local terminal is no longer part of the release.
- The deploy verifies the SSH key against the server before anything is
  built: a missing, invalid or unauthorized key now fails in seconds with a
  message that says exactly what to fix, instead of failing at the end of the
  deploy.
- The deployment documentation now describes the whole pipeline and states
  that only an unreachable server is retried, since retrying cannot fix a
  rejected key or a changed host key.
- **The daily dependency audit**: the pipeline now reads the committed
  lockfile every day and fails when it carries a known advisory, so the
  notification arrives before a vulnerable package reaches a release. It opens
  no pull request and changes no version. The advisories that are already
  known are still open, so the first runs fail until they are drained.

### Fixed

- **The local deploy script**: the documentation tarball now lands at a known
  path regardless of how deep the build output is. The previous pattern
  miscounted one directory level and dropped the tarball inside the docs
  folder, which made the upload step fail with "No such file or directory".
- **The local deploy script**: the private key is validated before it is
  installed as the SSH identity, so a malformed key fails with a clear message
  instead of an opaque SSH error at connection time. The key can also be given
  as the path of a file instead of as its content.

## [0.16.1] - 2026-08-05

### Fixed

- The `CardCode` component no longer stacks its own padding on top of the
  code block padding, and its `shadow` prop now removes the native card
  shadow.

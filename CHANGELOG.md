## {{ UNRELEASED_VERSION }} - [{{ UNRELEASED_DATE }}]({{ UNRELEASED_LINK }})

## v1.4.1 - [December 29, 2026](https://github.com/tanaabased/prepare-release-action/releases/tag/v1.4.1)

- Fixed ordinary and verified release sync to stop before updating commits or tags if your branch no longer matches your release SHA. [#59](https://github.com/tanaabased/prepare-release-action/issues/59) [#60](https://github.com/tanaabased/prepare-release-action/pull/60)
- Updated the development Bun version to 1.4.2 and removed automatic Bun version detection from `.tool-versions`; use `.bun-version` instead.

## v1.4.0 - [July 28, 2026](https://github.com/tanaabased/prepare-release-action/releases/tag/v1.4.0)

- Added automatic Bun version selection from `.bun-version`, `.tool-versions`, or `package.json` when `bun-version=auto`. [#34](https://github.com/tanaabased/prepare-release-action/pull/34)
- Fixed `actions/checkout` credentials to be restored when sync operations fail. [#33](https://github.com/tanaabased/prepare-release-action/pull/33)
- Fixed `PREPARE_RELEASE_VERSION` references in `commands` to resolve to the action's validated version without shell execution. [#32](https://github.com/tanaabased/prepare-release-action/pull/32)

## v1.3.0 - [April 11, 2026](https://github.com/tanaabased/prepare-release-action/releases/tag/v1.3.0)

- Added `json` support to `version-injector` so `commands` can update additional JSON manifests that already contain a top-level `version` key.
- Updated action runtime imports to stay compatible with current `@actions/core`, `@actions/exec`, and `@actions/github` packages.

## v1.2.1 - [March 14, 2026](https://github.com/tanaabased/prepare-release-action/releases/tag/v1.2.1)

- Added `PREPARE_RELEASE_VERSION` and the `resolved-version` action output so downstream commands and later workflow steps can reuse the resolved release version.
- Added README guidance and regression coverage for `version=dev` resolution from matching tags, `package.json.version`, and the unreleased fallback path.
- Fixed `version=dev` to handle repositories without matching tags by falling back to `package.json.version` or `v0.0.0-unreleased.<sha>`.

## v1.2.0 - [March 13, 2026](https://github.com/tanaabased/prepare-release-action/releases/tag/v1.2.0)

- Updated repository tooling, workflows, packaging, and documentation to align with Tanaab coding guidance.
- Added a bundled `version-injector` CLI for `js`, `sh`, and `ps1` `SCRIPT_VERSION` injection and exposed `dist/version-injector` on `PATH` for `commands`.
- Added `SCRIPT_VERSION` fallback logic to shipped entrypoints and updated the release flow to stamp `dist/index.js` and `dist/version-injector.js` with the release tag.

## v1.1.1 - [February 27, 2026](https://github.com/tanaabased/prepare-release-action/releases/tag/v1.1.1)

- Removed opinionated `v` prefix from default `sync-message` [#8](https://github.com/tanaabased/prepare-release-action/pull/8)

## v1.1.0 - [February 27, 2026](https://github.com/tanaabased/prepare-release-action/releases/tag/v1.1.0)

- Added a `sync-verified` input to optionally create sync commits through GitHub with verified signatures. [#6](https://github.com/tanaabased/prepare-release-action/pull/6)
- Removed the `lando-plugin` input and deleted Lando-specific release logic, helpers, and tests. [#5](https://github.com/tanaabased/prepare-release-action/pull/5)
- Removed the unused `@actions/github` dependency after eliminating release-context handling. [#5](https://github.com/tanaabased/prepare-release-action/pull/5)
- Switched verified sync commit creation to GraphQL `createCommitOnBranch` with base64-encoded file additions. [#6](https://github.com/tanaabased/prepare-release-action/pull/6)
- Updated sync test workflows to validate unsigned (`sync-test`) and verified (`sync-test-verified`) branch flows. [#6](https://github.com/tanaabased/prepare-release-action/pull/6)
- Updated workflows and documentation to drop `lando-plugin` usage and examples. [#5](https://github.com/tanaabased/prepare-release-action/pull/5)

## v1.0.0 - [February 26, 2026](https://github.com/tanaabased/prepare-release-action/releases/tag/v1.0.0)

- Added Bun runtime support files, including `.bun-version` and `bun.lock`. [#4](https://github.com/tanaabased/prepare-release-action/pull/4)
- Added comprehensive Mocha unit tests for every module in `utils/`. [#4](https://github.com/tanaabased/prepare-release-action/pull/4)
- Converted the action source and utility modules from CommonJS to ESM syntax. [#4](https://github.com/tanaabased/prepare-release-action/pull/4)
- Introduced per-file coverage enforcement and a `test` script with Mocha and `c8`. [#4](https://github.com/tanaabased/prepare-release-action/pull/4)
- Replaced `@vercel/ncc` bundling with `bun build` and regenerated distribution artifacts. [#4](https://github.com/tanaabased/prepare-release-action/pull/4)
- Switched repository tooling and GitHub Actions workflows from Node/npm to Bun. [#4](https://github.com/tanaabased/prepare-release-action/pull/4)
- Updated action runtime plumbing and documentation to use Bun-native commands. [#4](https://github.com/tanaabased/prepare-release-action/pull/4)
- Updated package and automation metadata to remove Node-specific versioning and lockfile settings. [#4](https://github.com/tanaabased/prepare-release-action/pull/4)

## v0.1.0

- Moved over from [@lando/prepare-release-action](https://github.com/lando/prepare-release-action)

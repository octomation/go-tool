---
code: GOT-40
id: I_kwDODa89W88AAAABSsOR_A
databaseId: 5549298172
number: 556
url: https://github.com/octomation/go-tool/issues/556
title: "ci/cd: release policy and curated changelog notes"
issueType: null
labels:
  - "type: feature"
  - "scope: docs"
  - "scope: inventory"
  - "impact: medium"
  - "effort: medium"
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2026-09-23T05:40:25Z
updatedAt: 2026-12-17T14:07:24Z
lastEditedAt: 2026-12-17T14:07:24Z
closedAt: null
---

# ci/cd: release policy and curated changelog notes

## Motivation

A release is a pushed `v*` tag, and the template already releases from curated notes: the first step of `cd.yml` checks the note `docs/content/changelog/<tag>.md` of a stable tag with `octomation/changelog-action`, and the note gives the release its title and body. Two gaps are left. The check runs only after the push, so a missing or refused note fails a release whose tag is already public. And a project that prefers the changelog GoReleaser builds from commits has no documented way to turn the check off.

## PoC

```bash
$ git push --atomic origin main v1.2.3
pre-push: v1.2.3: no note docs/content/changelog/v1.2.3.md in the tagged commit
error: failed to push some refs
```

## Acceptance criteria

- [ ] A `pre-push` hook refuses a stable `v*` tag whose commit lacks a note the changelog accepts, with the same check as `cd.yml`; `make release-check` runs it by hand (octomation/makefiles#82).
- [ ] The hooks are versioned in `.github/hooks` and wired by `make setup` through `core.hooksPath`, in place of `bin/lib/git/hooks` and `GIT_HOOKS` (octomation/makefiles#81).
- [ ] The workflows README says how to choose the policy: curated notes, the default, or the changelog GoReleaser generates, and what to remove for the latter.
- [ ] octomation/go-module and octomation/go-service carry the same.

## Out of scope

- The announcement of a release in the changelog showcase: the job `changelog` of `cd.hub.yml`.

<!-- 2026-09-23T07:08Z https://github.com/octomation/go-tool/issues/556#issuecomment-5790588582
Hook wiring (`.github/hooks` via `core.hooksPath`, and what to do with `bin/lib/git/hooks` + `GIT_HOOKS`) is tracked in octomation/makefiles#81.
-->

<!-- 2026-09-23T13:24Z https://github.com/octomation/go-tool/issues/556#issuecomment-5795657731
Settled design, implemented in octopot/indexit (uncommitted PoC):

- **One entry point:** `.github/scripts/release.mjs`, zero-dependency Node, with modes `check` (offline, used by the `pre-push` hook, `make release-check` and the first step of `cd.yml`), `render` (note → release body: strips frontmatter and the H1, makes site-relative Markdown/HTML links absolute from `SITE_URL`, prints the title), `preflight` (CI: required secrets are set and usable) and `doctor` (on demand, with remediation).
- **Note convention:** `docs/content/changelog/<tag>.md`, `.md` only, frontmatter `title`/`description`, first line `# <title>`, HTML allowed, MDX rejected. The note must be committed in the tagged commit and match the worktree.
- **Release branch:** the tag commit must be on its branch, pushed in the same push or already on `origin/<branch>`: the first `x-release.branches` rule (`{match: "^v(\\d+)\\.", branch: "v$1"}` for maintenance lines) or the default branch. `git push --atomic origin <branch> <tag>`.
- **Config:** `.github/settings.json` stores only what cannot be derived (release policy, required secrets); `.github/settings.cue` documents it; `cue` comes from the tools module. Owner/name, default branch, site URL (`configure-pages` → `SITE_URL` for Nextra and the renderer) and the tap (`.goreleaser.yml`) are derived. Probot's `settings.yml` stays; an own settings diff/apply is deferred.
- **goreleaser:** `release.name_template: '{{ envOrDefault "RELEASE_TITLE" .Tag }}'`, `release.preflight.fail_on_error: true` (needs ≥ v2.18), no hardcoded `release.github`; release with `github.token`, tap with its own secret.
- **Policies:** `curated, required` is what the hook enforces; `generated` stays possible by not installing the hook and dropping the check step.

Make targets: octomation/makefiles#82 (`release-check`), #83 (`doctor`), #84 (`config-vet`); hooks: octomation/makefiles#81.
-->

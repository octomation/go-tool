---
code: GOT-38
id: I_kwDODa89W85pCbm8
databaseId: 1762245052
number: 91
url: https://github.com/octomation/go-tool/issues/91
title: "ci/cd: speed up works with tools"
issueType: null
labels:
  - "type: improvement"
  - "scope: inventory"
  - "impact: high"
  - "effort: medium"
assignees:
  - kamilsk
milestone: "[[GOT-M1]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2023-06-18T11:19:15Z
updatedAt: 2026-12-17T14:07:19Z
lastEditedAt: 2026-12-17T14:07:19Z
closedAt: null
---

# ci/cd: speed up works with tools

## Motivation

The job `lint` of `ci.yml` runs `make tools`, which builds every tool of `tools/go.mod` from source, golangci-lint among them, and then `golangci-lint-action` downloads its own golangci-lint. The release job of `cd.yml` builds the tools as well. The caches keyed on `tools/go.sum` and the warmup workflow help only when they hit; a miss costs minutes of building tools the job does not run. The screenshot of 2023 in the comments shows an older pipeline.

## PoC

A run of CI on a cold cache before and after the change: the job `lint` builds only the tools it runs and no second golangci-lint, and the pull request shows both times.

## Acceptance criteria

- [ ] Each job installs only the tools it runs; `make tools` is not a step of every job.
- [ ] golangci-lint is either built from `tools/go.mod` or downloaded by its action, not both, and its version stays the one `tools/go.mod` requires.
- [ ] The pull request gives the times of the jobs on a cold and a warm cache, before and after.

## Out of scope

- Caching the modules and the build cache of the project.

<!-- 2023-06-18T11:19Z https://github.com/octomation/go-tool/issues/91#issuecomment-1596108402
e.g., https://github.com/octomation/go-tool/actions/runs/5303174229
-->

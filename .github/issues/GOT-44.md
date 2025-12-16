---
code: GOT-44
id: I_kwDODa89W88AAAABpfoVCg
databaseId: 7079597322
number: 600
url: https://github.com/octomation/go-tool/issues/600
title: "build: bring egg back on the tool directive or drop it"
issueType: Task
labels:
  - "type: improvement"
  - "scope: inventory"
  - "impact: low"
  - "effort: easy"
  - "scope: deps"
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2026-12-17T14:05:55Z
updatedAt: 2026-12-17T14:05:55Z
lastEditedAt: null
closedAt: null
---

# build: bring egg back on the tool directive or drop it

## Motivation

egg was the tool that managed the tools of a project. Its site https://egg.octolab.org/ does not open, and the README and the documentation no longer link it or install the example with `egg tools add`. The targets `go-deps-check`, `go-deps-update` and `go-tools-check` of the Makefile still call `egg` when it is on `PATH` and silently skip it when it is not, so they do something on one machine and nothing on another.

## PoC

```bash
$ make go-tools-check   # the same output with and without egg on PATH
```

## Acceptance criteria

- [ ] A decision is written: egg comes back on top of the `tool` directive of `tools/go.mod`, or it goes.
- [ ] If it comes back, its site serves again and the README and the documentation link it and install it.
- [ ] If it goes, the three targets no longer call `egg`, and what they did is done with `go list -m -u` and `go get tool`.
- [ ] The same in octomation/go-module and octomation/go-service.

## Out of scope

- Updating the tools themselves: Dependabot and `make go-tools-update`.

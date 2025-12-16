---
code: GOT-22
id: I_kwDODa89W85MDwPi
databaseId: 1276052450
number: 23
url: https://github.com/octomation/go-tool/issues/23
title: "build: compiled feature set"
issueType: null
labels:
  - "type: feature"
  - "scope: code"
  - "impact: medium"
  - "effort: medium"
assignees:
  - kamilsk
milestone: "[[GOT-M2]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2022-06-19T12:49:30Z
updatedAt: 2026-12-17T14:07:11Z
lastEditedAt: 2026-12-17T14:07:11Z
closedAt: null
---

# build: compiled feature set

## Motivation

`internal/config/features.go` lists the features of the tool, and `tool version` prints them, but the list is fixed in the source: `boilerplate` is always on. A tool made from the template may need builds with and without a feature, for example a build without the commands that reach the network. Go chooses at build time in two ways: build tags (`go build -tags`) leave the code of a feature out of the binary, and `-ldflags -X` sets a string variable. Build tags are the one that also removes the code.

## PoC

```bash
$ go build -tags no_boilerplate -o bin/tool . && bin/tool version | grep features
  features    : boilerplate=false
$ bin/tool panic
Error: unknown command "panic" for "tool"
```

## Acceptance criteria

- [ ] Each feature is a pair of files under a build tag: the tag removes its commands from the binary and sets its entry in `config.Features`.
- [ ] `tool version` prints the features the binary was built with.
- [ ] The Makefile and `.goreleaser.yml` take the tags of a build from one place; the default build keeps every feature.
- [ ] CI builds and tests both the default set and the set with every feature off.
- [ ] The README says how to add a feature and how to build without it.

## Out of scope

- Switching a feature at run time: that is configuration and flags.

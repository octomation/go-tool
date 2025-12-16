---
code: GOT-36
id: I_kwDODa89W85lEbIM
databaseId: 1695658508
number: 68
url: https://github.com/octomation/go-tool/issues/68
title: "go: support coverage profiling for integration tests"
issueType: null
labels:
  - "type: feature"
  - "scope: code"
  - "scope: inventory"
  - "impact: medium"
  - "effort: easy"
assignees:
  - kamilsk
milestone: "[[GOT-M1]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2023-05-04T09:44:34Z
updatedAt: 2026-12-17T14:07:14Z
lastEditedAt: 2026-12-17T14:07:14Z
closedAt: null
---

# go: support coverage profiling for integration tests

## Motivation

`make go-integration-test-with-coverage` runs `go test -tags integration -coverprofile`, which measures only the code a test calls in its own process; `main_test.go` calls `main()` that way. Since Go 1.20 a binary built with `go build -cover` writes its coverage into `GOCOVERDIR` as it runs (https://go.dev/testing/coverage/), so a test that runs the built `tool` as a user does can be measured too. None of octomation/go-module, octomation/go-tool and octomation/go-service does it.

## PoC

```bash
$ make go-integration-test-with-coverage
$ go tool covdata percent -i bin/coverage
	go.octolab.org/template/tool/internal/command	coverage: 64.0% of statements
```

## Acceptance criteria

- [ ] Integration tests run the built binary, for example with testscript, not `main()` inside the test process.
- [ ] The target builds the binary with `-cover`, sets `GOCOVERDIR` and merges the result with the profile of the unit tests into one report.
- [ ] CI keeps the merged report as the artifact the test job keeps today.
- [ ] The targets live in octomation/makefiles, and the three templates share them.

## Out of scope

- Where the coverage is reported: [[GOT-43]].

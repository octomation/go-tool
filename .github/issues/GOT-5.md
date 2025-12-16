---
code: GOT-5
id: MDU6SXNzdWU4OTI2NzAyNTE=
databaseId: 892670251
number: 6
url: https://github.com/octomation/go-tool/issues/6
title: "boilerplate: graceful wrap panic stack trace"
issueType: null
labels:
  - "type: feature"
  - "scope: code"
  - "impact: medium"
  - "effort: medium"
assignees:
  - kamilsk
milestone: "[[GOT-M1]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2021-05-16T13:20:17Z
updatedAt: 2026-12-17T14:07:31Z
lastEditedAt: 2026-12-17T14:07:31Z
closedAt: null
---

# boilerplate: graceful wrap panic stack trace

## Motivation

A panic in a command is recovered, and `main.go` prints its cause and stack with `%+v`: some twenty raw frames, the frames of cobra and of `safe.Do` among them, which hide where the panic came from. octolab/testit prints a compact trace with maruel/panicparse (`internal/stream/panicparse.go`).

## PoC

```bash
$ tool panic
panic: something went wrong
  internal/command/demo/panic.go:17 demo.Panic.func1
  main.go:35 main.main
```

## Acceptance criteria

- [ ] A recovered panic prints its cause and a compact trace: the frame that panicked comes first, the frames of the runtime, cobra and the recovery wrapper are left out or folded.
- [ ] The full trace is still available on request, by a flag or an environment variable.
- [ ] A test checks what `tool panic` prints, not only its exit code.

## Out of scope

- Exit codes of ordinary errors: [[GOT-4]].

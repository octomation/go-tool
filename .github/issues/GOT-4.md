---
code: GOT-4
id: MDU6SXNzdWU4Njk1Mjg4Nzk=
databaseId: 869528879
number: 5
url: https://github.com/octomation/go-tool/issues/5
title: "boilerplate: basic features"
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
createdAt: 2021-04-28T06:03:01Z
updatedAt: 2026-12-17T14:07:21Z
lastEditedAt: 2026-12-17T14:07:21Z
closedAt: null
---

# boilerplate: basic features

## Motivation

The example commands of the template show how a tool made from it behaves. Three behaviours are shown in `internal/command/demo`: a recovered panic, writing to stdout and writing to stderr. Two are missing: the tool exits with 1 on every error, whatever its cause, and no command reads its input from stdin.

## PoC

```bash
$ printf 'a\nb\n' | tool demo stdin
2 lines
$ tool demo stdin --unknown; echo $?
2
```

## Acceptance criteria

- [ ] A demo command reads stdin: from a pipe it reads to the end, from a terminal it says how to give the input instead of waiting silently.
- [ ] An error carries its exit code: the shutdown in `main.go` maps the class of an error to a code, and a usage error, for example, exits with 2 instead of 1.
- [ ] The classes and their codes are written in one place, and `main_test.go` checks the code of each.
- [ ] The README lists the exit codes.

## Out of scope

- A readable stack trace of a panic: [[GOT-5]].

---
code: GOT-45
id: I_kwDODa89W88AAAABpfoa6g
databaseId: 7079598826
number: 601
url: https://github.com/octomation/go-tool/issues/601
title: "dev: install gh and gum for the GitHub tasks"
issueType: Task
labels:
  - "type: improvement"
  - "scope: inventory"
  - "impact: low"
  - "effort: easy"
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2026-12-17T14:05:59Z
updatedAt: 2026-12-17T14:05:59Z
lastEditedAt: null
closedAt: null
---

# dev: install gh and gum for the GitHub tasks

## Motivation

The tasks of `bin/lib/tools/github.bash` call `gh workflow` and `gum choose`. `run tools install` used to put both into `bin/` from install.octolab.org/vendor, which answers 404, so the task and `@install` went away, and the tasks now need gh and gum installed by hand.

## PoC

```bash
$ run tools install && ls bin/
gh  gum
$ run github workflows   # lists the workflows and offers a choice
```

## Acceptance criteria

- [ ] `run tools install` on a clean machine puts gh and gum into `bin/` from a source that serves them, such as the releases of cli/cli and charmbracelet/gum, pinned and checked by checksum.
- [ ] The tasks of `bin/lib/tools/github.bash` run with them.
- [ ] Or, if that is not worth it, the tasks that need them are removed and the README says so.

## Out of scope

- An interactive interface of the tool itself: [[GOT-37]].

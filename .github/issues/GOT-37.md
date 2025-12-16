---
code: GOT-37
id: I_kwDODa89W85lb-ix
databaseId: 1701832881
number: 72
url: https://github.com/octomation/go-tool/issues/72
title: "go: cli: provide boilerplate for better TUI"
issueType: null
labels:
  - "type: feature"
  - "scope: code"
  - "impact: high"
  - "effort: medium"
  - "scope: deps"
assignees:
  - kamilsk
milestone: "[[GOT-M2]]"
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2023-05-09T10:43:22Z
updatedAt: 2026-12-17T14:07:16Z
lastEditedAt: 2026-12-17T14:07:16Z
closedAt: null
---

# go: cli: provide boilerplate for better TUI

## Motivation

The example commands of the template are plain cobra commands that print lines. A tool often needs more: a choice from a list, a form, a progress bar, styled output. Charm (bubbletea, lipgloss, huh) and rivo/tview are the common libraries. The template should show one way that works, without making every tool made from it interactive.

## PoC

```bash
$ tool demo choose            # in a terminal: pick with the arrow keys
picked: beta
$ tool demo choose --pick beta < /dev/null
picked: beta
```

## Acceptance criteria

- [ ] One library is chosen, and the README says why.
- [ ] One demo command shows an interactive choice and one shows styled output.
- [ ] Without a TTY, with `NO_COLOR` or with `TERM=dumb`, the commands print plain text and never wait for input.
- [ ] A test runs the commands without a TTY.
- [ ] Only the demo package imports the library, so removing the demo removes the dependency.

## Out of scope

- gum in the maintenance tasks of `bin/lib/tools/github.bash`: [[GOT-45]].

<!-- 2023-05-09T18:41Z https://github.com/octomation/go-tool/issues/72#issuecomment-1540697355
[How To Create A "Proper" CLI With Shell And Charm Gum](https://youtu.be/U8zCHA-9VLA), YouTube.
-->

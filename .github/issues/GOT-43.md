---
code: GOT-43
id: I_kwDODa89W88AAAABpfoPOQ
databaseId: 7079595833
number: 599
url: https://github.com/octomation/go-tool/issues/599
title: "ci/cd: report test coverage without a Codecov project"
issueType: Feature
labels:
  - "type: feature"
  - "scope: test"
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
createdAt: 2026-12-17T14:05:50Z
updatedAt: 2026-12-17T14:05:51Z
lastEditedAt: null
closedAt: null
---

# ci/cd: report test coverage without a Codecov project

## Motivation

The template no longer uploads coverage to Codecov: a repository made from it has neither a Codecov project nor its token, so the upload never worked there, and the old step only left a failure in the log of a job that passed. The test job still keeps the coverage report as an artifact, but nobody sees the number in a pull request.

## PoC

A pull request in a fresh repository made from the template, with no project or token on any service, shows the total coverage and its change against the base branch in the summary of the test job or in one comment.

## Acceptance criteria

- [ ] Coverage is reported for every pull request and for main without an account, a project or a token of its own.
- [ ] The report shows the total and the change against the base branch.
- [ ] The step works in forks and fails the job only when it is told to (a threshold is optional).
- [ ] The way is shared by octomation/go-module, octomation/go-tool and octomation/go-service, also at the level of a skill in octomation/maintainer.

## Out of scope

- Collecting the coverage of the built binary: [[GOT-36]].

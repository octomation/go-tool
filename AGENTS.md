# AGENTS.md

`go.octolab.org/template/tool` is a template of a CLI tool written in Go. Open
checks that outlive a working session, decisions that are waiting and the
follow-ups that still need an issue are kept in
[.github/self-control.md](.github/self-control.md).

A project is created from this template on GitHub and is then filled with its
own code and integrations. Read the examples here (the code, the commands, the
sections of the README and of the documentation) as a scaffold that shows what
such a project can do, not as defects to remove: the project made from the
template replaces them with its own.

## Releases

A release is a signed annotated tag `vX.Y.Z` on `main` with its note in
`docs/content/changelog/vX.Y.Z.md`, pushed to `origin`.

# Self-control

Open checks that outlive a working session: things to look at later, decisions
that are waiting, and follow-ups that still need an issue. Each item says when
to look, what proves it and what to do if it fails. An item is removed once it
is proven or moved into an issue.

## Watch

- [ ] **After the Dependabot run on Monday 2026-12-21, then weekly until it
  holds**: the log of the `go_modules in /tools` run lists the modules of the
  `tool` directive among the dependencies it checks. That proves GitHub has
  deployed dependabot/dependabot-core#17256, which lets version updates see
  them; a pull request of the `tools` group follows once a tool has a newer
  release that is at least seven days old. Until then `make go-tools-update`
  updates the tools.
- [ ] **On the first release of goreleaser/fileglob that builds with
  github.com/gobwas/glob v1**: return `github.com/goreleaser/goreleaser/v2` to
  the tools module next to golangci-lint and bring the `go-dist-check` target
  back. golangci-lint v2.16.0 requires glob v1.0.0, and fileglob v1.4.1
  imports packages that glob v1 no longer has, so the two do not build in
  one module. Until then goreleaser-action alone builds the release. Proven
  when `make tools` installs goreleaser and `make go-dist-check` passes.
  `go-dist-installer` stays out: it needs godownloader, which is archived.
- [ ] **After the first Dependabot pull request that changes only `go.mod`
  and `go.sum`**: its checks show the jobs of CI. That proves the path
  filters; if they are missing, file an issue with the links to the pull
  request and its checks.
- [ ] **On the first scheduled run of the runs cleanup** (day 2 of the
  month, the next is 2027-01-02): read the logs of the other workflows
  before it, and check afterwards that the runs of the last 7 days survive.
  A manual run proves that the cleanup goes through every workflow; the
  schedule and the 7 days it keeps are proven only by this run.
- [ ] **File an issue**: find a replacement for CodeClimate, which the
  template no longer uses, to report the quality of the code, also at the
  level of a skill in octomation/maintainer, so that every repository made
  from a template gets it the same way.
- [ ] **When octolab/hugs#94 is released**: run connect of the hub skills
  again and drop what the template keeps by hand outside their regions: the
  condition on `github.repository` of the job `hub` and of the step that
  keeps the Formula in `cd.yml`, and of the job `hub-check` in `ci.yml`.
  Proven when the skills write the condition themselves and report the
  regions up to date.
- [ ] **On the first run of the workflow Hubs after the announcement moved
  into it**, by hand from main for v1.1.0
  (`gh workflow run cd.hub.yml --ref main -f tag=v1.1.0`: a run on the tag
  takes the workflow of the tag, without the job), once the neighbours of
  the v1.1.0 announcement are in both changelogs: the cards of brew, install
  and vanity come out unchanged, and both rows of the job `changelog` find
  the announcement of v1.1.0 equal to the one they build, with no warning
  that it differs. A warning or a changed card goes into an issue with the
  log of the run.
- [ ] **When octolab/hugs#97 is released**: run connect of the hub skills
  again, so that a link step that fails is seen in the run and the
  announcement is not made without a link the release should carry. Until
  then a failed link step writes an announcement without that neighbour,
  once and for good: read the log of the job `links` before the
  announcement of a release is trusted. Proven when the skills write the
  link steps that way and the workflows hold them.
- [ ] **When octolab/hugs#100 and octomation/changelog-action#11 are
  released**: run connect of the changelog skill again. The workflows keep
  the announcement by hand as the job `changelog` of `cd.hub.yml`, a
  publication with the links of the other channels, and the skill of v0.4.1
  refuses to connect such a project and writes nothing. octolab/hugs#100
  also sets when a publish job runs, a dispatch of the workflow Hubs from a
  branch other than main among the cases. Proven when connect accepts the
  job and leaves the workflows as they are.
- [ ] **When octomation/changelog-action#10 is released**: run connect of
  the changelog skill again and drop what the release workflow keeps by
  hand: the glob `.github/workflows/cd*.yml` that the paths filters of
  `ci.yml` keep in place of the names of the release workflows, and the
  step "Check the release note" of the job `release` in `cd.yml`, which
  gives GoReleaser the title and the body of the note.
  Proven when connect accepts the names, writes the step or hands it over,
  and reports the workflows up to date.
- [ ] **On the first Nextra release after 4.6.1** (shuding/nextra#4990): move
  the `nextra-theme-docs` override in `docs/package.json` to zod 4.6.6 or
  later, or drop it, and drop the katex and minimatch overrides its own
  ranges cover. Proven when `npm audit` in `docs/` is clean and the site
  builds.

Overrides in `docs/package.json`:

| Package | Override | Why |
| --- | --- | --- |
| katex | `^0.18.2` | advisories below 0.18.2; Nextra and mermaid ask for 0.16 |
| minimatch | `^11.0.1` | advisories below 11.0.1; Nextra → ts-morph asks for 10 |
| zod | `4.1.12` under `nextra-theme-docs` | **kept vulnerable on purpose**: newer zod breaks Nextra 4.6.1 (shuding/nextra#5036). It validates the repository's own config at build time only; the alert (GHSA-mrhx-c7xc-m3w5) is dismissed as a tolerable risk |
| @xmldom/xmldom | `^0.9.12` under `speech-rule-engine@4.1.4` | advisories of the version speech-rule-engine asks for |

## Checks by occasion

Not open work: what to check each time the occasion comes.

### After a manual run of Continuous delivery on an older tag

- [ ] **Run the newest stable tag the same way**: GoReleaser moved the mark
  Latest of the GitHub releases to the older tag, and the run on the newest
  one moves it back. Proven when the Latest release names the newest stable
  tag.

### After the job brew of the workflow Hubs fails on a release

- [ ] **Run the workflow Hubs by hand for the tag within 30 days of the
  release and before the first cleanup of the runs at least 7 days after
  it**, at 06:00 UTC on day 2 of the month: the Formula is the artifact
  `homebrew` of the release run, which lives 30 days, and the scheduled
  cleanup deletes the runs older than 7 days with their artifacts. Proven
  when the job brew of that run is green.

### After Dependabot fails or a security alert opens

A security update of a transitive dependency of `docs/` fails with
`security_update_not_possible` when its parent pins an older range.

- [ ] **Lift it with `overrides`** in `docs/package.json`, then `npm install`
  and `npm audit` in `docs/`, and build the site. Proven when `npm ls <name>`
  shows the patched version and the site builds; add a row to the table of
  overrides above.
- [ ] **When an override cannot be lifted** (the site breaks), dismiss the
  alert as a tolerable risk with the reason and the upstream issue, and say
  so in the table.

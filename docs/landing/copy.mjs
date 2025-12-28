// The words of the landing. The sections and their order belong to the kit; a
// project made from the template rewrites this file and landing/demo.jsx.

export const copy = {
  hero: {
    title: 'One tag.\nFour builds.',
    lead: 'A Go CLI template with a Cobra command tree, tests, CI, documentation and GoReleaser already wired. Write the command, push a tag, and the archives are in a release.',
    // the shape of the first screen, and what it does under the main button
    params: { steady: false },
    over: { steady: true },
    tag: { anchor: 'cursor', text: 'Your command goes here' },
    // where the object stands on the first screen, over what the kit gives
    view: { x: 0.39, y: -0.02 },
    facts: [
      { value: '4 archives', label: 'macOS and Linux, amd64 and arm64' },
      { value: 'Go 1.26 · 1.27', label: 'and the latest, on every push' },
      { value: '1 tag', label: 'from a note to a release' },
      { value: '11 workflows', label: 'in the repository from the start' },
    ],
  },

  chores: {
    eyebrow: 'The two weeks you skip',
    title: 'You were about to spend two weeks on this.',
    after: 'All of it is done before you clone.',
    count: 'done before you clone',
    view: { x: 0.32 },
    items: [
      { text: 'Lay out the command tree', by: 'Cobra' },
      { text: 'Print the version, the commit and the build date', by: 'tool version' },
      { text: 'Generate the shell completions', by: 'bash · zsh · fish' },
      { text: 'Catch a panic and exit with the right code', by: 'main.go' },
      { text: 'Pick a linter and settle its config', by: 'golangci-lint' },
      { text: 'Run the tests on every Go you support', by: 'Go 1.26 · 1.27 · latest' },
      { text: 'Scan the dependencies for vulnerabilities', by: 'govulncheck' },
      { text: 'Pin the tools, the same in CI and on a laptop', by: 'tools/go.mod' },
      { text: 'Cross-compile for four platforms', by: 'GoReleaser' },
      { text: 'Pack the archives and list their checksums', by: 'checksums.txt' },
      { text: 'Write the Homebrew Formula', by: '.goreleaser.yml' },
      { text: 'Check the release config before the tag', by: 'ci.yml' },
      { text: 'Stand up a documentation site', by: 'Nextra' },
      { text: 'Group the dependency updates', by: 'Dependabot' },
    ],
  },

  box: {
    eyebrow: 'What is in the box',
    title: 'Five layers.\nOne of them is yours.',
    // from the base up; the last one is the layer the user writes
    layers: [
      {
        name: 'Upkeep',
        text: 'Dependabot proposes updates in groups, a week after an upstream release. Caches, old runs and stale issues are cleaned on a schedule, and a daily doctor watches the site, the pins and the tokens.',
        files: ['.github/dependabot.yml', 'doctor.yml', 'cleanup.*.yml'],
      },
      {
        name: 'Delivery',
        text: 'A release is a note plus a signed tag. GoReleaser builds four binaries, packs the archives with checksums, writes the Homebrew Formula and creates the GitHub release from the note.',
        files: ['cd.yml', 'cd.hub.yml', '.goreleaser.yml', 'docs/content/changelog/'],
      },
      {
        name: 'Documentation',
        text: 'A site built from docs/ on every push and deployed to GitHub Pages once you switch Pages on. You are reading the one the template ships.',
        files: ['docs/', 'cd.docs.yml'],
      },
      {
        name: 'Checks and tools',
        text: 'golangci-lint, govulncheck, the tidy and generate checks, the tests on Go 1.26, Go 1.27 and the latest release, a build of the binary and a check of the release config.',
        files: ['ci.yml', '.golangci.yml', 'tools/go.mod', 'Makefile'],
      },
      {
        name: 'Your commands',
        yours: true,
        text: 'stdout, stderr and panic are the examples. Replace them with the commands you came here to write: the root command, the version and the completions stay.',
        files: ['main.go', 'internal/command/'],
      },
    ],
  },

  run: {
    eyebrow: 'The first tag',
    title: 'Tag once. Watch it ship.',
    lead: 'The checks need no setup: the workflows are already in the repository you created, pinned to commits and scoped to the permissions they need. A signed tag with a note is the whole release.',
    done: 'green',
    acts: [
      {
        name: 'push',
        command: 'git push origin main',
        steps: [
          { job: 'lint', note: 'golangci-lint, tidy, go generate' },
          { job: 'test · go 1.26', note: 'race detector on' },
          { job: 'test · go 1.27', note: 'race detector, coverage' },
          { job: 'test · latest', note: 'race detector on' },
          { job: 'build', note: 'make install gives one binary' },
          { job: 'release config', note: 'goreleaser check' },
        ],
      },
      {
        name: 'tag',
        command: 'git push origin v0.1.0',
        steps: [
          { job: 'note', note: 'docs/content/changelog/v0.1.0.md, checked' },
          { job: 'checks', note: 'the same checks and tests' },
          { job: 'build', note: 'darwin and linux, amd64 and arm64' },
          { job: 'archives', note: 'four tar.gz and checksums.txt' },
          { job: 'release', note: 'a GitHub release from the note' },
        ],
      },
    ],
  },

  // where a release goes after the tag: the channels of Hugs this template itself
  // ships through, with the commands their pages give; vX.Y.Z in a command is the
  // latest release
  reach: {
    eyebrow: 'Distribution',
    title: 'You build.\nHugs distributes.',
    lead: 'A release is not yet a delivery. Hugs packs each one for the channels people already install from, and gives the project a front door for people and their agents.',
    state: 'live for this template',
    home: 'https://hugs.octolab.net/go-tool/',
    connect: '/docs/release/#the-hubs',
    how: 'How to connect yours',
    note: 'The install script runs in sh: read it first. Homebrew installs the current Formula and pins no version: for an exact release, use the install script with its version. These are the live pages of this template. In a repository made from it the workflow cd.hub.yml stays off until you connect it, and Hugs is not open to other makers yet: the owners of its hubs admit a repository.',
    channels: [
      { type: 'install', hue: 155, name: 'Install script', what: 'The binary, into ~/.local/bin', host: 'install.octolab.org', href: 'https://install.octolab.org/catalog/go-tool/', command: 'curl -sSf https://install.octolab.org/go-tool | sh -s -- -b ~/.local/bin vX.Y.Z' },
      { type: 'brew', hue: 75, name: 'Homebrew', what: 'The current Formula, no version pin', host: 'brew.octolab.org', href: 'https://brew.octolab.org/catalog/go-tool/', command: 'brew install --formula octolab/tap/go-tool' },
      { type: 'go', hue: 222, name: 'Go modules', what: 'The import path and its page', host: 'go.octolab.org', href: 'https://go.octolab.org/template/tool/', command: 'go install go.octolab.org/template/tool@vX.Y.Z' },
      { type: 'changelog', hue: 25, name: 'Changelog', what: 'An announcement of every release', host: 'changelog.octolab.org', href: 'https://changelog.octolab.org/catalog/go-tool/' },
    ],
  },

  domain: {
    label: 'Try the binary',
    eyebrow: 'Try the binary',
    title: 'It already runs.',
    lead: 'This is the example the template builds, command for command. Run it here, then install the real one: the released binary of the template ships through Homebrew, an install script and go install.',
    form: 'prompt',
    params: { steady: false },
    view: { x: -0.5, y: -0.47, scale: 0.7 },
  },

  agents: {
    eyebrow: 'People and agents',
    title: 'Briefed for agents.',
    lead: 'An agent starts where you do. AGENTS.md tells it how the repository releases, what the checks expect and how to read the examples, so it ships the way you would.',
    points: [
      { name: 'AGENTS.md', text: 'The rules of the repository in one file: releases, the hubs, how to read the examples.' },
      { name: 'Checks that answer back', text: 'Every push is linted, scanned, tested and built, so an agent learns at once what it broke.' },
      { name: 'Agent skills', soon: true, text: 'Skills that create a project from the template and connect it for you.' },
    ],
    prompt: 'Create the private repository acme/ship from the template octomation/go-tool and name the module github.com/acme/ship. Read AGENTS.md first. Add a deploy command with tests, run make test lint, and open a pull request.',
    trace: [
      'gh repo create acme/ship --template octomation/go-tool --private --clone',
      'cd ship',
      './Taskfile init github.com/acme/ship',
      'make test lint',
      'pull request opened, CI is running',
    ],
  },

  lineup: {
    eyebrow: 'The family',
    title: 'One family.\nThree places to start.',
    lead: 'The same checks, tools and release path at every stage. Each template carries the one before it and adds what its kind of project needs.',
  },

  final: {
    eyebrow: 'Ready when you are',
    title: 'The prompt\nis yours.',
    lead: 'That is long enough to create a repository from this template and have its first CI run on the way.',
  },
}

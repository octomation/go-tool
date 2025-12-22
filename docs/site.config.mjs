// What this site is: a member of the Typical Go family and the facts of its own
// repository. The kit reads everything about the site from here.
import { member } from './kit/family.mjs'

const repo = 'octomation/go-tool'

export const site = {
  ...member('go-tool'),
  description: 'A template of a Go command-line tool with a Cobra command tree, tests, CI, documentation and GoReleaser releases already wired.',
  module: 'go.octolab.org/template/tool',
  github: `https://github.com/${repo}`,
  generate: `https://github.com/${repo}/generate`,
  create: `gh repo create my-tool --template ${repo} --public --clone`,
}

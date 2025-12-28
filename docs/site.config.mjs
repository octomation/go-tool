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
  // the visibility is the person's choice; private is the safe one to offer
  create: `gh repo create my-tool --template ${repo} --private --clone`,
  createNote: 'Creates a private repository in your GitHub account from main of the template and clones it. Pick --public so that go install and Pages work for others. An agent asks you for the name and the visibility first.',
}

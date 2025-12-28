// The scene of this template: a terminal with the example binary in it. The
// install commands in it name the newest stable release, which only the server
// knows.
import { latestStable } from '../kit/releases.mjs'
import { Terminal } from './terminal.jsx'

export function Demo() {
  return <Terminal version={latestStable()?.version} />
}

'use client'

// The terminal of the scene, with the example binary in it. The answers are the
// ones the commands of the template give; nothing is run.
import { useEffect, useRef, useState } from 'react'
import { pin } from '../kit/commands/text.mjs'
import { useStage } from '../kit/stage.jsx'
import './demo.css'

const HELP = `An example of a typical CLI tool written in Go, made from the template octomation/go-tool.

Usage:
  tool [command]

Available Commands:
  completion  Generate the autocompletion script for the specified shell
  help        Help about any command
  panic
  stderr
  stdout
  version     show application version

Flags:
  -h, --help   help for tool

Use "tool [command] --help" for more information about a command.`

const SHELLS = ['bash', 'zsh', 'fish', 'powershell']

// vX.Y.Z is the latest release, as on the landing
const INSTALL = [
  { label: 'Homebrew', command: 'brew install --formula octolab/tap/go-tool' },
  { label: 'Script', command: 'curl -sSf https://install.octolab.org/go-tool | sh -s -- -b ~/.local/bin vX.Y.Z' },
  { label: 'Go', command: 'go install go.octolab.org/template/tool@vX.Y.Z' },
]

const TRY = ['tool --help', 'tool stdout Hello, world!', 'tool stderr not this time', 'tool version', 'tool completion zsh', 'tool panic']

// the platform line of the version follows the machine of the reader
function platform() {
  const agent = typeof navigator === 'undefined' ? '' : `${navigator.userAgentData?.platform || navigator.platform || ''}`.toLowerCase()
  if (agent.includes('mac')) return 'darwin/arm64'
  if (agent.includes('linux')) return 'linux/amd64'
  return 'linux/amd64'
}

// What a line of input gives: the lines of the answer and the exit code. A line
// of kind "note" is a remark of this page, not output of the binary.
function answer(input, installs = INSTALL) {
  const line = input.trim()
  if (!line) return { lines: [], code: 0 }
  if (line === 'clear') return { clear: true, lines: [], code: 0 }
  const install = installs.find(item => item.command === line)
  if (install) return { lines: [{ kind: 'note', text: 'This installs the example binary the template releases. Run it in your own terminal, then come back and type tool.' }], code: 0 }
  const [program, command, ...rest] = line.split(/\s+/)
  if (program !== 'tool') return { lines: [{ kind: 'err', text: `command not found: ${program}` }, { kind: 'note', text: 'Only the example binary lives here. Try: tool --help' }], code: 127 }
  const text = line.replace(/^tool\s+\S+\s*/, '')
  switch (command) {
    case 'stdout':
      return { lines: [{ kind: 'out', text: text || 'stdout content' }], code: 0 }
    case 'stderr':
      return { lines: [{ kind: 'err', text: text || 'stderr content' }], code: 0 }
    case 'panic':
      return {
        boom: true,
        lines: [
          { kind: 'err', text: `recovered: ${text || 'unexpected panic'}` },
          { kind: 'err', text: '---' },
          { kind: 'err', text: 'unexpected panic occurred' },
          { kind: 'note', text: 'The stack trace follows here. The panic is caught in main.go, and the exit code says so.' },
        ],
        code: 1,
      }
    case 'version':
      return {
        lines: [
          { kind: 'out', text: `tool:\n  version     : dev\n  build date  : unknown\n  git hash    : unknown\n  go version  : go1.27.5\n  go compiler : gc\n  platform    : ${platform()}\n  features    : boilerplate=true` },
          { kind: 'note', text: 'A build from source says dev. make install and GoReleaser put the tag, the commit and the date in.' },
        ],
        code: 0,
      }
    case 'completion':
      if (SHELLS.includes(rest[0])) return { lines: [{ kind: 'note', text: `The completion script for ${rest[0]} prints here. Load it with: source <(tool completion ${rest[0]})` }], code: 0 }
      return { lines: [{ kind: 'note', text: `Name a shell: ${SHELLS.map(shell => `tool completion ${shell}`).join(', ')}` }], code: 0 }
    default:
      // the root command takes no arguments and has nothing to run: it shows the help
      return { lines: [{ kind: 'out', text: HELP }], code: 0 }
  }
}

export function Terminal({ version }) {
  const installs = INSTALL.map(item => ({ ...item, command: pin(item.command, version) }))
  const stage = useStage()
  const [log, setLog] = useState([{ id: 0, input: 'tool --help', ...answer('tool --help') }])
  const [value, setValue] = useState('')
  const [typing, setTyping] = useState(false)
  const screen = useRef(null)
  const field = useRef(null)
  const next = useRef(1)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  // the screen follows what is typed; the first answer is read from its top
  useEffect(() => {
    if (next.current > 1) screen.current?.scrollTo({ top: screen.current.scrollHeight, behavior: 'smooth' })
  }, [log])

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  const run = input => {
    const result = answer(input, installs)
    if (result.clear) setLog([])
    else setLog(entries => [...entries.slice(-12), { id: next.current++, input, ...result }])
    setValue('')
    // the object answers too: the cursor holds its light, a panic throws the blocks apart
    if (result.boom) {
      stage?.params({ built: 0.25 })
      later(() => stage?.params({ built: 1 }), 900)
    } else {
      stage?.params({ steady: true })
      later(() => stage?.params({ steady: false }), 1200)
    }
  }

  // a suggested command is typed out before it runs
  const type = command => {
    if (typing) return
    setTyping(true)
    setValue('')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const step = reduced ? 0 : 16
    for (let i = 1; i <= command.length; i++) later(() => setValue(command.slice(0, i)), i * step)
    later(
      () => {
        run(command)
        setTyping(false)
      },
      command.length * step + (reduced ? 0 : 220),
    )
  }

  const submit = event => {
    event.preventDefault()
    if (!typing) run(value)
  }

  return (
    <div className="term glow" onClick={() => field.current?.focus({ preventScroll: true })}>
      <div className="term-bar">
        <span className="term-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="term-name">tool — the example binary</span>
        <span className="term-hint">simulated</span>
      </div>
      <div className="term-screen" ref={screen} role="log" aria-live="polite" aria-label="The terminal of the example">
        {log.map(entry => (
          <div key={entry.id} className="term-entry">
            <p className="term-in">
              <span aria-hidden="true">$</span> {entry.input}
            </p>
            {entry.lines.map((line, i) => (
              <pre key={i} data-kind={line.kind}>
                {line.text}
              </pre>
            ))}
            {entry.code !== 0 && <p className="term-code">exit {entry.code}</p>}
          </div>
        ))}
        <form className="term-line" onSubmit={submit}>
          <label htmlFor="term-field" aria-hidden="true">
            $
          </label>
          <input
            id="term-field"
            ref={field}
            value={value}
            onChange={event => !typing && setValue(event.target.value)}
            spellCheck="false"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            enterKeyHint="go"
            placeholder="tool stdout Hello, world!"
            aria-label="A command for the example binary"
          />
        </form>
      </div>
      <div className="term-keys">
        <p>Run</p>
        <div>
          {TRY.map(command => (
            <button key={command} type="button" onClick={() => type(command)} disabled={typing}>
              {command.replace(/^tool /, '')}
            </button>
          ))}
        </div>
        <p>Install</p>
        <div>
          {installs.map(item => (
            <button key={item.label} type="button" onClick={() => type(item.command)} disabled={typing} title={item.command}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

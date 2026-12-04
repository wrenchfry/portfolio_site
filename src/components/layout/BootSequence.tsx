interface BootSequenceProps {
  lines: string[]
  visible: boolean
}
export function BootSequence({ lines, visible }: BootSequenceProps) {
  return visible ? <div className="boot-status" role="status"><span className="sr-only">{lines.at(-1)}</span>Getting settled…</div> : null
}

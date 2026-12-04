import { useEffect, useMemo, useRef, useState } from 'react'
import ForceGraph2D, { type ForceGraphMethods, type NodeObject } from 'react-force-graph-2d'
import { Button } from '../ui/button'
import type { SkillBranch, SkillNode } from '../../types/portfolio'

interface GraphNode { id: string; name: string; branch?: SkillBranch; kind: 'root' | 'skill' | 'center' }
const colorTokens: Record<SkillBranch, string> = {
 languages: '--color-branch-languages', frontend: '--color-branch-web',
 'backend-data': '--color-branch-backend', 'cloud-tools': '--color-branch-cloud', practices: '--color-branch-concepts',
}
export default function SkillGraph({ skills, activeId, onSelect }: { skills: SkillNode[]; activeId: string | null; onSelect: (id: string) => void }) {
 const host = useRef<HTMLDivElement>(null)
 const graph = useRef<ForceGraphMethods<GraphNode> | undefined>(undefined)
 const [width, setWidth] = useState(0)
 const activeBranch = skills.find(skill => skill.id === activeId)?.branch
 const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])
 const colors = useMemo(() => {
  const theme = getComputedStyle(document.documentElement)
  return { ink: theme.getPropertyValue('--color-ink').trim(), muted: theme.getPropertyValue('--color-muted').trim(),
   rule: theme.getPropertyValue('--color-rule').trim(), paper: theme.getPropertyValue('--color-paper').trim(),
   font: theme.getPropertyValue('--font-body').trim(),
   branches: Object.fromEntries(Object.entries(colorTokens).map(([key, token]) => [key, theme.getPropertyValue(token).trim()])) }
 }, [])
 const data = useMemo(() => {
  const roots = skills.filter(skill => skill.kind === 'root')
  const nodes: NodeObject<GraphNode>[] = [{ id: 'center', name: 'Skills', kind: 'center', fx: 0, fy: 0 }]
  const links: { source: string; target: string }[] = []
  roots.forEach((root, index) => {
   const angle = -Math.PI / 2 + index * 2 * Math.PI / roots.length
   const x = Math.cos(angle) * 205, y = Math.sin(angle) * 205
   nodes.push({ ...root, x, y, fx: x, fy: y })
   links.push({ source: 'center', target: root.id })
   const leaves = skills.filter(skill => skill.kind === 'skill' && skill.branch === root.branch)
   leaves.forEach((skill, leafIndex) => {
    const spread = angle - 1.25 + leafIndex * 2.5 / Math.max(1, leaves.length - 1)
    nodes.push({ ...skill, x: x + Math.cos(spread) * 110, y: y + Math.sin(spread) * 110 })
    links.push({ source: root.id, target: skill.id })
   })
  })
  return { nodes, links }
 }, [skills])
 useEffect(() => {
  const el = host.current
  if (!el) return
  const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
  observer.observe(el)
  return () => observer.disconnect()
 }, [])
 useEffect(() => {
  const api = graph.current
  if (!api || !width) return
  api.d3Force('charge')?.strength(-130)
  api.d3Force('link')?.distance(105).strength(.55)
  api.d3Force('center', null)
  api.zoomToFit(0, 55)
  const observer = new IntersectionObserver(([entry]) => {
   if (entry.isIntersecting) api.resumeAnimation()
   else api.pauseAnimation()
  })
  if (host.current) observer.observe(host.current)
  return () => observer.disconnect()
 }, [width])
 useEffect(() => {
  if (width > 0 && width < 640) graph.current?.zoomToFit(0, 65, node => node.branch === activeBranch)
 }, [width, activeBranch])
 const paint = (node: NodeObject<GraphNode>, ctx: CanvasRenderingContext2D) => {
  const x = node.x ?? 0, y = node.y ?? 0
  const radius = node.kind === 'skill' ? 4 : node.kind === 'center' ? 9 : 8
  const color = node.branch ? colors.branches[node.branch] : colors.ink
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fillStyle = color; ctx.fill()
  if (node.id === activeId) { ctx.beginPath(); ctx.arc(x, y, radius + 5, 0, Math.PI * 2); ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke() }
  ctx.font = `${node.kind === 'skill' ? 12 : 14}px ${colors.font}`
  ctx.textAlign = 'center'; ctx.textBaseline = 'top'
  const words = node.name.split(' ')
  const lines: string[] = []; let line = ''
  words.forEach(word => { if ((line + ' ' + word).trim().length > 21 && line) { lines.push(line); line = word } else line = (line + ' ' + word).trim() })
  if (line) lines.push(line)
  lines.forEach((text, i) => {
   ctx.lineWidth = 4; ctx.strokeStyle = colors.paper
   ctx.strokeText(text, x, y + radius + 8 + i * 15)
   ctx.fillStyle = node.kind === 'skill' ? colors.muted : colors.ink
   ctx.fillText(text, x, y + radius + 8 + i * 15)
  })
 }
 return <div className="force-map">
  <div ref={host} className="force-map-canvas" role="img" aria-label="Connected skill graph with five category hubs. Skill categories and skill buttons are available below the graph.">
   {width > 0 ? <ForceGraph2D ref={graph} width={width} height={width < 640 ? 440 : 680} graphData={data}
    backgroundColor={colors.paper} nodeCanvasObject={paint} nodeLabel="name" linkColor={() => colors.rule} linkWidth={1}
    nodePointerAreaPaint={(node, color, ctx) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(node.x ?? 0, node.y ?? 0, 16, 0, Math.PI * 2); ctx.fill() }}
    onNodeClick={node => { if (node.kind !== 'center') onSelect(node.id) }}
    onNodeDragEnd={node => { if (node.kind === 'skill') { node.fx = node.x; node.fy = node.y } }}
    warmupTicks={reduced ? 100 : 60} cooldownTicks={reduced ? 0 : 80}
    onEngineStop={() => graph.current?.zoomToFit(0, width < 640 ? 65 : 55, width < 640 ? node => node.branch === activeBranch : undefined)}
    enableZoomInteraction={false} /> : null}
  </div>
  <div className="graph-controls"><div>
   <Button variant="ghost" size="sm" aria-label="Zoom out of skill graph" onClick={() => { const api = graph.current; if (api) api.zoom(api.zoom() / 1.25, 0) }}>−</Button>
   <Button variant="ghost" size="sm" aria-label="Zoom into skill graph" onClick={() => { const api = graph.current; if (api) api.zoom(api.zoom() * 1.25, 0) }}>+</Button>
   <Button variant="ghost" size="sm" onClick={() => graph.current?.zoomToFit(0, 55)}>Fit graph</Button>
  </div></div>
 </div>
}

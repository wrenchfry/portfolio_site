import { lazy, Suspense, useState } from 'react'
import { SectionHeading } from '../layout/SectionHeading'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import type { SkillNode } from '../../types/portfolio'
const SkillGraph = lazy(() => import('../canvas/SkillGraph'))
export function SkillTreeSection({ skills }: { skills: SkillNode[] }) {
 const [activeId, setActiveId] = useState<string | null>(() => skills.find(skill => skill.id === 'react')?.id ?? skills[0]?.id ?? null)
 const active = skills.find(skill => skill.id === activeId)
 const roots = skills.filter(skill => skill.kind === 'root')
 const branch = active?.branch ?? roots[0]?.branch
 const root = roots.find(skill => skill.branch === branch)
 const leaves = skills.filter(skill => skill.kind === 'skill' && skill.branch === branch)
 return <section className="section-shell" id="skill-tree">
  <div className="skill-heading"><SectionHeading kicker="Skill Tree" title="Skill map" />
  </div>
  <Suspense fallback={<p className="graph-loading">Loading skill map…</p>}><SkillGraph skills={skills} activeId={activeId} onSelect={setActiveId} /></Suspense>
  <div className="skill-category-links sr-only focus-within:not-sr-only" role="group" aria-label="Skill categories">{roots.map(category => <Button key={category.id} variant="ghost" aria-pressed={branch === category.branch} onClick={() => setActiveId(category.id)}>{category.name}</Button>)}</div>
  <div className="skill-detail-grid">
   <article className="skill-details" aria-live="polite">{active ? <>
    <div className="skill-detail-title"><h3>{active.name}</h3><Badge variant="outline">{active.kind === 'skill' ? active.source : 'Category'}</Badge></div>
    <p className="skill-experience">{active.experience ?? active.description}</p>
   </> : null}</article>
   <div className="skill-details">{root ? <><h3 className="branch-title">{root.name}</h3>
    <div className="branch-skills">{leaves.map(skill => <Button key={skill.id} variant="ghost" aria-pressed={activeId === skill.id} onClick={() => setActiveId(skill.id)}>{skill.name}</Button>)}</div>
   </> : null}</div>
  </div>
 </section>
}

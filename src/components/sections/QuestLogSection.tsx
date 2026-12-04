import { useState } from 'react'
import { Button } from '../ui/button'
import { RepoContributors } from './RepoContributors'
import { formatMonthYear } from '../../lib/utils'
import type { RepoSummary } from '../../types/portfolio'

export function QuestLogSection({ repos }: { repos: RepoSummary[] }) {
  const [expanded, setExpanded] = useState<Set<number>>(() => new Set())
  const toggle = (id: number) => setExpanded((current) => {
    const next = new Set(current)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return next
  })
  return (
    <ol className="quest-log repository-list" aria-label="Project quests">
      {repos.map((repo) => {
        const isExpanded = expanded.has(repo.id)
        const detailsId = `quest-details-${repo.id}`
        return <li className="quest-entry" key={repo.id}>
          <Button type="button" variant="outline" size="icon" className="quest-toggle" aria-label={`${isExpanded ? 'Hide' : 'Show'} details for ${repo.name}`} aria-expanded={isExpanded} aria-controls={detailsId} onClick={() => toggle(repo.id)}><span aria-hidden="true">{isExpanded ? '−' : '+'}</span></Button>
          <article className="quest-card repository-row">
            <div className="quest-title-row"><h3><a href={repo.url} rel="noreferrer" target="_blank">{repo.name.replace(/[-_]/g, ' ')}</a></h3><span className={`quest-status ${repo.homepage ? 'quest-status-live' : ''}`}>{repo.archived ? 'Archived' : repo.homepage ? 'Live' : 'Source'}</span></div>
            <p className="quest-summary">{repo.description || 'Explore the source code and project history on GitHub.'}</p>
            <div className="quest-card-footer"><span className="quest-language">{repo.language ?? 'Project'}</span><div className="repository-actions"><a className="quest-link" href={repo.url} rel="noreferrer" target="_blank">Repo</a>{repo.homepage ? <a className="quest-link" href={repo.homepage} rel="noreferrer" target="_blank">Live</a> : null}</div></div>
            <div className="quest-details" id={detailsId} hidden={!isExpanded}><span>Updated {formatMonthYear(repo.updatedAt)}</span><span>{repo.stars} stars</span>{isExpanded ? <RepoContributors repoUrl={repo.url} /> : null}</div>
          </article>
        </li>
      })}
    </ol>
  )
}

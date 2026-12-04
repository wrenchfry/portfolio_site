import { useState } from 'react'
import { SectionHeading } from '../layout/SectionHeading'
import { Button } from '../ui/button'
import { formatShortNumber } from '../../lib/utils'
import { QuestLogSection } from './QuestLogSection'
import { repositorySnapshot } from '../../data/repositorySnapshot'
import type { useGithubProfile } from '../../hooks/useGithubProfile'

type GithubState = ReturnType<typeof useGithubProfile>
const statLabels = [
  { key: 'publicRepos', label: 'Public repos' },
  { key: 'followers', label: 'Followers' },
  { key: 'following', label: 'Following' },
  { key: 'totalStars', label: 'Stars' },
] as const
export function GithubSection({ github }: { github: GithubState }) {
  const [showAll, setShowAll] = useState(false)
  const repos = github.data?.repos ?? repositorySnapshot
  const visibleRepos = showAll ? repos : repos.slice(0, 6)
  return (
    <section className="section-shell work-section" id="github">
      <div className="work-heading">
        <SectionHeading kicker="Quest Log" title="Quest log" subtitle="Projects, experiments, and the code behind them." />
        <Button asChild variant="outline">{github.data ? <a href={github.data.htmlUrl} rel="noreferrer" target="_blank">Open GitHub</a> : <a href="https://github.com/wrenchfry" rel="noreferrer" target="_blank">Open GitHub</a>}</Button>
      </div>
      {github.data ? <dl className="github-stats">
        {statLabels.map((item) => <div key={item.key}><dt>{item.label}</dt><dd>{github.data ? item.key === 'totalStars' ? formatShortNumber(github.data[item.key]) : github.data[item.key] : github.status === 'error' ? 'Unavailable' : '…'}</dd></div>)}
      </dl> : null}
      {github.status === 'loading' ? <p className="data-notice" role="status">Refreshing GitHub. Showing a saved project list for now.</p> : null}
      {github.status === 'error' ? <p className="data-notice" role="status">Live GitHub data is unavailable. Showing public repositories saved on 3 December 2026.</p> : null}
      {github.status === 'ready' && repos.length === 0 ? <p className="data-notice">No public repositories to show yet.</p> : null}
      <QuestLogSection repos={visibleRepos} />
      {repos.length > 6 ? <Button variant="outline" className="mt-8" aria-expanded={showAll} onClick={() => setShowAll((current) => !current)}>{showAll ? 'Show fewer repositories' : `View all ${repos.length} repositories`}</Button> : null}
    </section>
  )
}

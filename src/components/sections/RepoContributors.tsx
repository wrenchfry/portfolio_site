import { useEffect, useState } from 'react'
import { fetchRepoContributors } from '../../lib/github'
import { contributorSnapshot } from '../../data/contributorSnapshot'
import type { GithubContributor } from '../../types/portfolio'

export function RepoContributors({ repoUrl }: { repoUrl: string }) {
 const key = repoUrl.split('/').filter(Boolean).at(-1)?.toLowerCase() ?? ''
 const [contributors, setContributors] = useState<GithubContributor[] | null>(contributorSnapshot[key] ?? null)
 const [failed, setFailed] = useState(false)
 useEffect(() => {
  let current = true
  fetchRepoContributors(repoUrl).then(data => { if (current) setContributors(data) }).catch(() => { if (current) setFailed(true) })
  return () => { current = false }
 }, [repoUrl])
 return <div className="repo-contributors">
  <h4>Contributors</h4>
  {contributors?.length ? <ul>{contributors.map(person => <li key={person.login}><a href={person.profileUrl} target="_blank" rel="noreferrer">
   <img src={person.avatarUrl} width="32" height="32" alt="" loading="lazy" onError={event => { event.currentTarget.style.visibility = 'hidden' }} /><span>{person.login}</span>
  </a></li>)}</ul> : <p role="status">{contributors ? 'No contributors listed yet.' : failed ? 'Contributors unavailable right now.' : 'Loading contributors…'}</p>}
  <a className="quest-link" href={repoUrl + '/graphs/contributors'} target="_blank" rel="noreferrer">View contribution history</a>
 </div>
}

import { SectionHeading } from '../layout/SectionHeading'
import type { AchievementCard } from '../../types/portfolio'

export function AchievementsSection({ achievements }: { achievements: AchievementCard[] }) {
  return (
    <section className="section-shell milestones-section" id="achievements">
      <SectionHeading kicker="Milestones" title="Milestones" />
      <div className="milestone-list">
        {achievements.map((achievement) => <article className="milestone" key={achievement.id}>
          <div className="milestone-date"><span>{achievement.earnedAt}</span><span>{achievement.issuer}</span></div>
          <div><h3>{achievement.title}</h3>{achievement.summary ? <p>{achievement.summary}</p> : null}
            {achievement.link ? <a className="text-link" href={achievement.link} rel="noreferrer" target="_blank">Inspect reward</a> : null}
          </div>
        </article>)}
      </div>
    </section>
  )
}

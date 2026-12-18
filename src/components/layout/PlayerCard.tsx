import { WrenchfrySprite } from '../canvas/WrenchfrySprite'
import { clamp, getBirthdayStats } from '../../lib/utils'
import type { SiteProfile } from '../../types/portfolio'

export function PlayerCard({ profile }: { profile: SiteProfile }) {
  const birthdayStats = getBirthdayStats(profile.birthDate)
  const level = Math.min(birthdayStats.age, 200)
  const bars = [
    { id: 'hp', label: 'Health', value: clamp(profile.stats.hp, 0, 100), max: 100, display: `${profile.stats.hp}/100`, description: 'Health' },
    { id: 'level', label: 'Level', value: level, max: 200, display: `${level}/200`, description: `Age ${birthdayStats.age} of a maximum level of 200` },
    { id: 'xp', label: 'Experience', value: birthdayStats.daysElapsed, max: birthdayStats.daysInYear, display: `${birthdayStats.daysElapsed}/${birthdayStats.daysInYear} XP`, description: `${birthdayStats.daysElapsed} days since the last birthday; ${birthdayStats.daysUntilBirthday} days until the next birthday` },
  ]
  return (
        <aside className="player-profile rpg-player-card" aria-labelledby="player-card-title">
          <div className="player-identity">
            <div className="player-avatar"><WrenchfrySprite scale={4} interactive={false} portrait /></div>
            <div className="player-card-name"><h2 id="player-card-title">wrenchfry</h2><p>Developer</p></div>
            <span className="player-level-badge">Lv. {level}</span>
          </div>
          <dl className="player-stats">{bars.map((bar) => <div key={bar.id}>
            <dt>{bar.label}</dt><dd>{bar.display}</dd>
            <div className={`stat-track stat-${bar.id}`} role="meter" aria-label={bar.label} aria-valuetext={bar.description} aria-valuenow={bar.value} aria-valuemin={0} aria-valuemax={bar.max}><span style={{ transform: `scaleX(${bar.value / bar.max})` }} /></div>
          </div>)}</dl>
          <p className="birthday-note">{level === 200 ? 'Maximum level reached.' : birthdayStats.isBirthday ? `Level up! Now level ${level}.` : `${birthdayStats.daysUntilBirthday} days to level ${level + 1}`}</p>
        </aside>
  )
}

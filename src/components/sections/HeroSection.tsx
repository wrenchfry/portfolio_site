import { PlayerCard } from '../layout/PlayerCard'
import { Button } from '../ui/button'
import type { SiteProfile } from '../../types/portfolio'
interface HeroSectionProps {
  profile: SiteProfile
}
export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section className="hero section-shell" id="about" aria-labelledby="hero-title">
      <div className="portfolio-intro">
        <h1 id="hero-title">Lesego<br />Sindani</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-description">{profile.headline}</p>
        <div className="hero-actions">
          <Button asChild><a href="#github">Explore my work</a></Button>
          <Button asChild variant="outline"><a download href={`${import.meta.env.BASE_URL}Lesego_Sindani_JRDEV_CV.pdf`}>Download CV</a></Button>
        </div>
        <p className="hero-availability">{profile.availability}</p>
      </div>
      <PlayerCard profile={profile} />
    </section>
  )
}

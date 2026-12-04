import { SiteHeader } from './components/layout/SiteHeader'
import { RetroBackdrop } from './components/canvas/RetroBackdrop'
import { AchievementsSection } from './components/sections/AchievementsSection'
import { ContactSection } from './components/sections/ContactSection'
import { GithubSection } from './components/sections/GithubSection'
import { HeroSection } from './components/sections/HeroSection'
import { SkillTreeSection } from './components/sections/SkillTreeSection'
import { buildPortfolio } from './data/portfolio'
import { useGithubProfile } from './hooks/useGithubProfile'

function App() {
  const github = useGithubProfile('wrenchfry')
  const content = buildPortfolio(github.data)

  return (
    <div className="site-wrap">
      <RetroBackdrop />
      <SiteHeader handle={content.profile.handle} />

      <main className="site-main container" id="main-content">
        <HeroSection
          profile={content.profile}
        />
        <GithubSection github={github} />
        <SkillTreeSection skills={content.skills} />
        <AchievementsSection achievements={content.achievements} />
        <ContactSection profile={content.profile} />
      </main>

      <footer className="site-footer container">
        <div className="footer-inner">
          <p>
            {content.profile.name}
          </p>
          <p>{new Date().getFullYear()} portfolio</p>
        </div>
      </footer>
    </div>
  )
}

export default App

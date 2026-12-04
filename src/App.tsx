import { BootSequence } from './components/layout/BootSequence'
import { SiteHeader } from './components/layout/SiteHeader'
import { RetroBackdrop } from './components/canvas/RetroBackdrop'
import { AchievementsSection } from './components/sections/AchievementsSection'
import { ContactSection } from './components/sections/ContactSection'
import { GithubSection } from './components/sections/GithubSection'
import { HeroSection } from './components/sections/HeroSection'
import { SkillTreeSection } from './components/sections/SkillTreeSection'
import { buildFallbackPortfolio } from './data/fallbackPortfolio'
import { useBootSequence } from './hooks/useBootSequence'
import { useGithubProfile } from './hooks/useGithubProfile'

const bootMessages = [
  '> INITIALIZING PORTFOLIO...',
  '> LOADING PIXEL ENGINE... OK',
  '> MOUNTING SKILL TREE... OK',
  '> CONNECTING GITHUB API... OK',
  '> ALL SYSTEMS NOMINAL',
]

function App() {
  const github = useGithubProfile('wrenchfry')
  const content = buildFallbackPortfolio(github.data)
  const boot = useBootSequence(bootMessages)

  return (
    <div className="site-wrap">
      <RetroBackdrop />
      <BootSequence lines={boot.lines} visible={boot.visible} />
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

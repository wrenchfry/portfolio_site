const navItems = [
  { href: '#about', label: 'About' },
  { href: '#github', label: 'Work' },
  { href: '#skill-tree', label: 'Skills' },
  { href: '#achievements', label: 'Milestones' },
  { href: '#contact', label: 'Contact' },
]
export function SiteHeader({ handle }: { handle: string }) {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="header-inner container">
        <a className="wordmark" href="#main-content" aria-label="Lesego Sindani home">LS</a>
        <span className="header-handle">{handle}</span>
        <nav aria-label="Main navigation">{navItems.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</nav>
      </div>
    </header>
  )
}

interface SectionHeadingProps {
  kicker: string
  title: string
  subtitle?: string
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <h2>
          {title}
        </h2>
        {subtitle ? (
          <p className="section-description">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  )
}

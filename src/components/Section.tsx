type Props = {
  title?: string
  eyebrow?: string
  children: React.ReactNode
  background?: 'default' | 'alt'
}

export default function Section({ title, eyebrow, children, background = 'default' }: Props) {
  return (
    <section className={`section section--${background}`}>
      <div className="container">
        {(eyebrow || title) && (
          <header className="section__header">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && <h2 className="section__title">{title}</h2>}
          </header>
        )}
        <div className="section__content">{children}</div>
      </div>
    </section>
  )
}

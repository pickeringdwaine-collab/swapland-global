type Props = {
  title: string
  subtitle?: string
  ctaText?: string
  ctaHref?: string
  image?: string
}

export default function Hero({ title, subtitle, ctaText, ctaHref = '#', image }: Props) {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">{title}</h1>
          {subtitle && <p className="hero__subtitle">{subtitle}</p>}
          {ctaText && (
            <a href={ctaHref} className="btn btn--primary">{ctaText}</a>
          )}
        </div>
        {image && <img className="hero__image" src={image} alt="Hero" />}
      </div>
    </section>
  )
}

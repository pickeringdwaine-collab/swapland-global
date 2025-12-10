type Props = {
  title: string
  description?: string
  image?: string
  href?: string
  meta?: string
}

export default function Card({ title, description, image, href = '#', meta }: Props) {
  const content = (
    <article className="card card--elevated">
      {image && <div className="card__media"><img src={image} alt="" /></div>}
      <div className="card__body">
        {meta && <div className="card__meta">{meta}</div>}
        <h3 className="card__title">{title}</h3>
        {description && <p className="card__desc">{description}</p>}
      </div>
    </article>
  )

  return href ? <a className="card__link" href={href}>{content}</a> : content
}

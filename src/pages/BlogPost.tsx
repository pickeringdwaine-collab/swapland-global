import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPost } from '../lib/blog'
import SEO from '../components/SEO'

export default function BlogPost() {
  const { slug } = useParams()
  const [state, setState] = useState<{ html: string, title: string, description?: string, date?: string, toc: { level: number, text: string, id: string }[], readMins: number } | null>(null)

  useEffect(() => {
    if (!slug) return
    getPost(slug).then(res => {
      if (!res) { setState(null); return }
      const readMins = Math.max(1, Math.round((res.words || 0) / 225))
      setState({ html: res.html, title: res.meta.title, description: res.meta.description, date: res.meta.date, toc: res.headings, readMins })
    })
  }, [slug])

  if (!slug) return null

  if (state === null) {
    return (
      <section className="prose">
        <h1>Post not found</h1>
        <p><Link to="/blog">Back to blog</Link></p>
      </section>
    )
  }

  return (
    <article className="prose post">
      <SEO title={state.title} description={state.description} />
      <p className="muted">{state.date} • {state.readMins} min read</p>
      <h1>{state.title}</h1>
      {state.toc && state.toc.length > 0 && (
        <nav className="toc">
          <strong>On this page</strong>
          <ul>
            {state.toc.map((h, i) => (
              <li key={i} style={{ marginLeft: (h.level - 2) * 12 }}><a href={`#${h.id}`}>{h.text}</a></li>
            ))}
          </ul>
        </nav>
      )}
      <div dangerouslySetInnerHTML={{ __html: state.html }} />
      <div className="share">
        <span>Share:</span>
        <a className="btn btn--ghost" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(state.title)}&url=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noreferrer">X/Twitter</a>
        <a className="btn btn--ghost" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noreferrer">Facebook</a>
        <a className="btn btn--ghost" href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(state.title)}`} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
      <p><Link to="/blog">← Back to blog</Link></p>
    </article>
  )
}

import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPost } from '../lib/blog'
import SEO from '../components/SEO'

export default function BlogPost() {
  const { slug } = useParams()
  const [state, setState] = useState<{ html: string, title: string, description?: string, date?: string } | null>(null)

  useEffect(() => {
    if (!slug) return
    getPost(slug).then(res => {
      if (!res) { setState(null); return }
      setState({ html: res.html, title: res.meta.title, description: res.meta.description, date: res.meta.date })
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
      <p className="muted">{state.date}</p>
      <h1>{state.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: state.html }} />
      <p><Link to="/blog">← Back to blog</Link></p>
    </article>
  )
}

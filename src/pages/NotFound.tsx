import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <section className="prose">
      <SEO title="Page Not Found" />
      <h1>404 — Not Found</h1>
      <p>Sorry, we couldn't find that page.</p>
      <p><Link to="/" className="btn btn--primary">Go Home</Link></p>
    </section>
  )
}

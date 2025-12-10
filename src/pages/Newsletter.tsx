import SEO from '../components/SEO'

export default function Newsletter() {
  function onSubmit() {
    // Fire a Plausible goal if available
    // @ts-ignore
    window.plausible && window.plausible('Newsletter Subscribe')
  }
  return (
    <section className="prose">
      <SEO title="Newsletter" />
      <h1>Newsletter</h1>
      <p>Get my latest insights on brand, consumer attention, and building in public—straight to your inbox.</p>
      <form className="form" action={(import.meta as any).env?.VITE_FORMSPREE_NEWSLETTER || 'https://formspree.io/f/your-id'} method="POST" onSubmit={onSubmit}>
        <label>
          Email
          <input type="email" name="email" required placeholder="you@example.com" />
        </label>
        <button className="btn btn--primary">Subscribe</button>
      </form>
      <p className="muted">You can replace this with Substack, ConvertKit, Beehiiv, or any provider.</p>
    </section>
  )
}

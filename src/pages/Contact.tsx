export default function Contact() {
  return (
    <section className="prose">
      <h1>Contact</h1>
      <p>For speaking, partnerships, or media inquiries, reach out below.</p>
      <form className="form" action="https://formspree.io/f/your-id" method="POST">
        <div className="form__row">
          <label>
            Name
            <input type="text" name="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" required />
          </label>
        </div>
        <label>
          Message
          <textarea name="message" rows={5} required />
        </label>
        <button type="submit" className="btn btn--primary">Send</button>
      </form>
      <p className="muted">Replace the Formspree endpoint with your own provider or API when ready.</p>
    </section>
  )
}

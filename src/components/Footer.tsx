export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <strong className="logo--brand">JuneCancun.com</strong>
          <p className="muted">Artist • Creator • Storyteller</p>
        </div>
        <div className="footer__links">
          <a href="https://www.instagram.com/junecancun/reels/" target="_blank" rel="noreferrer" aria-label="Instagram" className="social">Instagram</a>
          <a href="#" aria-label="YouTube" className="social">YouTube</a>
          <a href="#" aria-label="LinkedIn" className="social">LinkedIn</a>
        </div>
        <p className="muted">© {year} YourName. All rights reserved.</p>
      </div>
    </footer>
  )
}

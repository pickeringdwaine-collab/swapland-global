export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <strong>YourName</strong>
          <p className="muted">Entrepreneur • Author • Speaker</p>
        </div>
        <div className="footer__links">
          <a href="#" aria-label="Twitter" className="social">Twitter/X</a>
          <a href="#" aria-label="Instagram" className="social">Instagram</a>
          <a href="#" aria-label="YouTube" className="social">YouTube</a>
          <a href="#" aria-label="LinkedIn" className="social">LinkedIn</a>
          <a href="#" aria-label="Podcast" className="social">Podcast</a>
        </div>
        <p className="muted">© {year} YourName. All rights reserved.</p>
      </div>
    </footer>
  )
}

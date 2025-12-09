import { useEffect, useState } from 'react'

const PLAUSIBLE_DOMAIN = 'junecancun.com'

export default function AnalyticsConsent() {
  const [consented, setConsented] = useState<boolean>(() => {
    return typeof window !== 'undefined' && localStorage.getItem('consent_analytics') === 'true'
  })

  useEffect(() => {
    if (consented) {
      // Inject Plausible script
      const script = document.createElement('script')
      script.setAttribute('defer', '')
      script.setAttribute('data-domain', PLAUSIBLE_DOMAIN)
      script.src = 'https://plausible.io/js/script.js'
      document.head.appendChild(script)
    }
  }, [consented])

  if (consented) return null

  return (
    <div className="consent">
      <div className="container consent__inner">
        <span>We use privacy-friendly analytics to improve this site.</span>
        <div className="consent__actions">
          <button className="btn btn--primary" onClick={() => { localStorage.setItem('consent_analytics','true'); setConsented(true) }}>Allow</button>
          <button className="btn" onClick={() => { localStorage.setItem('consent_analytics','false'); setConsented(false) }}>Decline</button>
        </div>
      </div>
    </div>
  )
}

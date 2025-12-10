import { useEffect } from 'react'

export default function InstagramEmbed({ url }: { url: string }) {
  useEffect(() => {
    // Load Instagram embed script once
    if ((window as any).__ig_script_loaded) return
    const s = document.createElement('script')
    s.src = 'https://www.instagram.com/embed.js'
    s.async = true
    s.onload = () => { (window as any).__ig_script_loaded = true; ; (window as any).instgrm && (window as any).instgrm.Embeds.process() }
    document.body.appendChild(s)
  }, [])

  useEffect(() => {
    // Re-process embeds on prop change
    ;(window as any).instgrm && (window as any).instgrm.Embeds.process()
  }, [url])

  return (
    <blockquote className="instagram-media" data-instgrm-permalink={url} data-instgrm-version="14" style={{ background: '#111', border: '1px solid var(--border)', borderRadius: '12px', padding: 0, margin: 0 }}>
      <a href={url} target="_blank" rel="noreferrer">View on Instagram</a>
    </blockquote>
  )
}

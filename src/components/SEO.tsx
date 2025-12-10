import { Helmet } from 'react-helmet-async'

export type SEOProps = {
  title?: string
  description?: string
  image?: string
  url?: string
}

export default function SEO({ title, description, image, url }: SEOProps) {
  const siteName = 'JuneCancun.com'
  const defaultTitle = 'JuneCancun.com — Artist • Creator • Storyteller'
  const t = title ? `${title} | ${siteName}` : defaultTitle
  const desc = description || 'Official website of JuneCancun.'
  const img = image || '/og-default.png'
  const base = (import.meta as any).env?.VITE_SITE_URL || ''
  const canonical = base ? `${base}${url || '/'}` : (url || '/')
  return (
    <Helmet>
      <title>{t}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={t} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={img} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  )
}

import Hero from '../components/Hero'
import Section from '../components/Section'
import Card from '../components/Card'

import SEO from '../components/SEO'

export default function Home() {
  return (
    <>
      <SEO title="Home" description="Entrepreneur • Author • Speaker" />
      <Hero
        title="Empowering entrepreneurs and creators"
        subtitle="I build companies, write books, and help people win in the long run."
        ctaText="Subscribe to newsletter"
        ctaHref="/newsletter"
      />

      <Section eyebrow="Featured" title="Recent Content">
        <div className="grid grid--3">
          <Card title="How to build brand in 2025" meta="Blog" description="Practical strategies for attention and trust." />
          <Card title="Keynote: Consumer trends" meta="Speaking" description="Signals shaping the next decade." />
          <Card title="New book announcement" meta="Books" description="Exploring modern leadership and empathy." />
        </div>
      </Section>

      <Section background="alt" eyebrow="Media" title="Watch & Listen">
        <div className="media-embed">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="YouTube video"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
          <iframe
            src="https://open.spotify.com/embed-show/5CfCWKI5pZ28U0uOzXkDHe?utm_source=generator"
            title="Podcast"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        </div>
      </Section>

      <Section eyebrow="Companies" title="What I'm building">
        <div className="grid grid--3">
          <Card title="Company One" description="A modern media company." />
          <Card title="Company Two" description="Consumer products at scale." />
          <Card title="Company Three" description="Education for creators." />
        </div>
      </Section>
    </>
  )
}

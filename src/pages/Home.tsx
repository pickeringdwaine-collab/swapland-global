import Hero from '../components/Hero'
import Section from '../components/Section'
import Card from '../components/Card'
import InstagramEmbed from '../components/InstagramEmbed'

import SEO from '../components/SEO'

export default function Home() {
  return (
    <>
      <SEO title="Home" description="Artist • Creator • Storyteller" />
      <Hero
        title="JuneCancun"
        subtitle="Art, culture, and stories that move people."
        ctaText="Follow on Instagram"
        ctaHref="https://www.instagram.com/junecancun/reels/"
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

      <Section eyebrow="Instagram" title="Latest Reels">
        <div className="grid grid--2">
          <InstagramEmbed url="https://www.instagram.com/junecancun/reel/" />
          <InstagramEmbed url="https://www.instagram.com/junecancun/reels/" />
        </div>
      </Section>

      <Section eyebrow="About" title="About the Artist">
        <div className="grid grid--2">
          <div>
            <p className="muted">JuneCancun blends art, culture, and storytelling into experiences that resonate. This site showcases work-in-progress, thoughts, and creations shaped by community and curiosity.</p>
            <p className="muted">Follow on Instagram for behind-the-scenes and drops.</p>
          </div>
          <div>
            <Card title="Featured Work" description="Selected pieces and collaborations coming soon." />
          </div>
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

export type Post = {
  slug: string
  title: string
  description?: string
  date?: string
}

const files = import.meta.glob('../content/posts/*.md', { as: 'raw' })

function parseFrontmatter(raw: string) {
  // Very small frontmatter parser: expects ---\nkey: value\n---
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/)
  const fm: Record<string, string> = {}
  let body = raw
  if (fmMatch) {
    const block = fmMatch[1]
    block.split('\n').forEach(line => {
      const [k, ...rest] = line.split(':')
      if (!k) return
      fm[k.trim()] = rest.join(':').trim()
    })
    body = raw.slice(fmMatch[0].length).trim()
  }
  return { fm, body }
}

function mdToHtml(md: string): string {
  // minimal Markdown -> HTML converter (headings, bold/italic, code, links, paragraphs)
  let html = md
  // escape html
  html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  // code blocks ```
  html = html.replace(/```([\s\S]*?)```/g, (_m, code) => `<pre><code>${code}</code></pre>`)
  // headings
  html = html.replace(/^###### (.*)$/gm, '<h6>$1</h6>')
             .replace(/^##### (.*)$/gm, '<h5>$1</h5>')
             .replace(/^#### (.*)$/gm, '<h4>$1</h4>')
             .replace(/^### (.*)$/gm, '<h3>$1</h3>')
             .replace(/^## (.*)$/gm, '<h2>$1</h2>')
             .replace(/^# (.*)$/gm, '<h1>$1</h1>')
  // inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>')
  // bold/italic
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
             .replace(/\*([^*]+)\*/g, '<em>$1</em>')
  // links [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
  // paragraphs (wrap lines that are not block elements)
  html = html.replace(/^(?!<h\d|<pre|<ul|<ol|<li|<p|<blockquote|<img|<code|\s*$)(.+)$/gm, '<p>$1</p>')
  return html
}

export async function getPosts(): Promise<Post[]> {
  const entries = await Promise.all(
    Object.entries(files).map(async ([path, loader]) => {
      const raw = await loader()
      const { fm } = parseFrontmatter(raw)
      const slug = path.split('/').pop()!.replace(/\.md$/, '')
      return {
        slug,
        title: fm.title || slug,
        description: fm.description,
        date: fm.date,
      }
    })
  )
  // sort by date desc if available
  return entries.sort((a,b) => (b.date || '').localeCompare(a.date || ''))
}

export type PostDetail = { meta: Post, html: string, headings: { level: number, text: string, id: string }[], words: number }

export async function getPost(slug: string): Promise<PostDetail | null> {
  const match = Object.entries(files).find(([path]) => path.endsWith(`${slug}.md`))
  if (!match) return null
  const raw = await match[1]()
  const { fm, body } = parseFrontmatter(raw)
  // Build headings and ids from markdown first
  const headings: { level: number, text: string, id: string }[] = []
  body.split('\n').forEach(line => {
    const m = line.match(/^(#{1,6})\s+(.*)$/)
    if (m) {
      const level = m[1].length
      const text = m[2].trim()
      const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-')
      headings.push({ level, text, id })
    }
  })
  // Inject ids into headings for HTML output
  let html = mdToHtml(body)
  headings.forEach(h => {
    const re = new RegExp(`<h${h.level}>([^<]+)</h${h.level}>`)
    html = html.replace(re, `<h${h.level} id="${h.id}">$1</h${h.level}>`)
  })
  const words = body.split(/\s+/).filter(Boolean).length
  return {
    meta: {
      slug,
      title: fm.title || slug,
      description: fm.description,
      date: fm.date,
    },
    html,
    headings,
    words,
  }
}

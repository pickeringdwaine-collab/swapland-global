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

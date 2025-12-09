import Card from '../components/Card'

const posts = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  title: `Post Title ${i + 1}`,
  description: 'Short description of the post goes here to tease the content.',
  meta: 'Blog • 5 min read',
}))

export default function Blog() {
  return (
    <section>
      <h1>Blog</h1>
      <div className="grid grid--3">
        {posts.map(p => (
          <Card key={p.id} title={p.title} description={p.description} meta={p.meta} />
        ))}
      </div>
    </section>
  )
}

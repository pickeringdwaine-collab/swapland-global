import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { getPosts, type Post } from '../lib/blog'

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    getPosts().then(setPosts)
  }, [])

  return (
    <section>
      <h1>Blog</h1>
      <div className="grid grid--3">
        {posts.map(p => (
          <Card key={p.slug} title={p.title} description={p.description} meta={p.date} href={`#/blog/${p.slug}`} />
        ))}
      </div>
    </section>
  )
}

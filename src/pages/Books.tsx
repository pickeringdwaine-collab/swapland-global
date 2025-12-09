import Card from '../components/Card'

export default function Books() {
  return (
    <section>
      <h1>Books</h1>
      <div className="grid grid--3">
        <Card title="Jab, Jab, Jab, Right Hook" description="How to tell your story in a noisy world." />
        <Card title="Crush It!" description="Why now is the time to cash in on your passion." />
        <Card title="Twelve and a Half" description="Leveraging emotional ingredients for business." />
      </div>
    </section>
  )
}

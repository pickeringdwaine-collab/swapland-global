import Card from '../components/Card'

export default function Companies() {
  return (
    <section>
      <h1>Companies</h1>
      <div className="grid grid--3">
        <Card title="VaynerMedia" description="A full-service global agency built to drive relevance." />
        <Card title="VeeFriends" description="NFTs with utility and community at the core." />
        <Card title="VaynerSports" description="Athlete-first representation." />
      </div>
    </section>
  )
}

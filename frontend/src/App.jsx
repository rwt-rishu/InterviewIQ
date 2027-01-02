import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Card from './components/Card.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="grid gap-6 px-6 py-12 md:grid-cols-3 md:px-16">
        <Card title="AI Questions" description="Questions for your role and topic." image="🤖" action="Learn more" />
        <Card title="Answer Feedback" description="See what to improve in each answer." image="📝" action="Learn more" />
        <Card title="Progress Tracking" description="Watch your scores over time." image="📈" action="Learn more" />
      </div>
      <Footer />
    </>
  )
}
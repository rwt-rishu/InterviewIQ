import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="flex flex-col items-center gap-8 bg-slate-100 px-6 py-16 md:flex-row md:justify-between md:px-16">
      <div className="max-w-xl text-center md:text-left">
        <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">Practise interviews with AI</h1>
        <p className="mt-4 text-lg text-slate-600">Get questions, feedback and track your progress.</p>
        <Link to="/login" className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white">
          Start Practising
        </Link>
      </div>
      <div className="flex h-56 w-full max-w-md items-center justify-center rounded-xl bg-slate-300 text-6xl">
        🎤
      </div>
    </section>
  )
}
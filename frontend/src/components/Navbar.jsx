import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 px-6 py-4 text-white">
      <Link to="/" className="text-2xl font-bold">InterviewIQ</Link>
      <div className="order-last flex w-full flex-wrap gap-5 sm:order-none sm:w-auto">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/about">About</Link>
        <Link to="/login">Login</Link>
      </div>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600">R</div>
    </nav>
  )
}
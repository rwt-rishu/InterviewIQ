export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 bg-slate-900 px-6 py-6 text-slate-300 md:flex-row">
      <div className="flex gap-4">
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a href="#">Privacy</a>
      </div>
      <p>© 2027 InterviewIQ</p>
      <div className="flex gap-3">
        <a href="#" aria-label="GitHub">🐙</a>
        <a href="#" aria-label="LinkedIn">💼</a>
        <a href="#" aria-label="Email">✉️</a>
      </div>
    </footer>
  )
}
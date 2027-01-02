export default function Card({ title, description, image, action }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow">
      <div className="flex h-32 items-center justify-center rounded-lg bg-slate-100 text-5xl">{image}</div>
      <h3 className="mt-4 text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-slate-600">{description}</p>
      {action && <button className="mt-4 font-semibold text-blue-600">{action}</button>}
    </div>
  )
}
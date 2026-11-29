
export const metadata = { title: 'Church Directory — Member Portal', robots: { index: false, follow: false } }

export default function Directory() {
  return (
    <div className="card p-6">
      <h1 className="font-display font-extrabold text-xl">Member Directory — Restricted</h1>
      <p className="text-sm text-muted">Search members, cell directory, department directory — privacy-controlled. Members control what is visible.</p>
      <div className="mt-4 rounded-xl border border-black/10 p-4 text-sm">Demo: Only leaders can see full directory. Enable via Admin → Settings → Permissions.</div>
    </div>
  )
}


export const metadata = { title: 'Member Resources — Member Portal', robots: { index: false, follow: false } }

export default function SavedResources() {
  return (
    <div className="card p-6">
      <h1 className="font-display font-extrabold text-xl">Saved Resources</h1>
      <p className="text-sm text-muted">Your library — Bible study, prayer, evangelism, spiritual growth. Heart to save from Resources.</p>
      <div className="mt-4 grid sm:grid-cols-2 gap-3">
        {['Prayer Guide — May', 'Faith That Prevails — notes', 'Cell Evangelism Toolkit'].map(r => (
          <div key={r} className="rounded-xl border border-black/10 p-4 text-sm">
            {r}
          </div>
        ))}
      </div>
    </div>
  )
}

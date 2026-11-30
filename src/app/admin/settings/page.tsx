'use client'
import { useEffect, useState } from 'react'


export default function SettingsPage() {
  const [logs,setLogs]=useState<any[]>([])
  const [users,setUsers]=useState<any[]>([])
  const pending = users.filter((u:any)=> u.emailVerified===false)
  const isOld=(u:any)=> (Date.now()-new Date(u.createdAt).getTime()) > 48*3600*1000
  const loadUsers=()=> fetch('/api/admin/users').then(r=>r.json()).then(j=> setUsers(j.users||[])).catch(()=> setUsers([]))
  const activate=async(id:string)=>{
    await fetch('/api/admin/users',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,emailVerified:true})})
    loadUsers()
  }
  useEffect(()=>{
    fetch('/api/audit-log?limit=50').then(r=>r.json()).then(j=> setLogs(j.logs||[])).catch(()=>{})
    fetch('/api/auth/me').then(r=>r.json()).catch(()=>{})
    loadUsers()
  },[])
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="font-display font-black text-xl">Roles & Permissions</h1>
        <p className="text-sm text-muted">RBAC enforced server-side (requireRole) + client guard. Roles: member → leader → admin → superadmin. Each API checks role before leaking data.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-navy text-white"><tr><th className="text-left px-3 py-2">Role</th><th className="text-left px-3 py-2">Modules</th><th className="text-left px-3 py-2">Guard</th></tr></thead>
            <tbody className="text-slate-600">
              {[
                ['Super Admin', 'All', 'All routes + users'],
                ['Admin', 'All except user role escalation', 'admin:*'],
                ['Leader', 'Own cell, own department', 'leader:* — cellId scoped'],
                ['Member', 'Member portal only', 'member:*'],
                ['Guest', 'Public pages only', 'no session → /login redirect'],
              ].map(r => (<tr key={r[0]} className="border-t"><td className="px-3 py-2 font-semibold">{r[0]}</td><td className="px-3 py-2">{r[1]}</td><td className="px-3 py-2 font-mono text-xs">{r[2]}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card p-6">
        <h3 className="font-display font-extrabold">Users & account activation</h3>
        <p className="text-xs text-muted">Self-registered accounts wait here until the church office activates them — no family member waits unseen. Ageing alert fires past 48 hours.</p>
        {pending.length > 0 && (
          <div className="mt-3 rounded-xl bg-red-50 border border-red-200 p-3 text-xs font-bold text-red-800" role="status">
            {pending.length} account{pending.length===1?'':'s'} awaiting activation{isOld(pending[0]) ? ' — some past 48h' : ''}. Please make the welcome call, then activate below.
          </div>
        )}
        <div className="mt-3 card p-0 overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-navy text-white"><tr><th className="text-left px-3 py-2">Name</th><th className="text-left px-3 py-2">Email</th><th className="text-left px-3 py-2">Role</th><th className="text-left px-3 py-2">Status</th><th className="text-left px-3 py-2">Action</th></tr></thead>
            <tbody className="text-slate-600">
              {users.length===0 && <tr><td colSpan={5} className="px-3 py-4 text-center text-muted">User list needs admin auth — sign in as admin to view.</td></tr>}
              {users.map((u:any)=>(
                <tr key={u.id} className="border-t">
                  <td className="px-3 py-2 font-semibold">{u.name}</td>
                  <td className="px-3 py-2">{u.email}</td>
                  <td className="px-3 py-2 capitalize">{u.role}</td>
                  <td className="px-3 py-2">
                    {u.emailVerified
                      ? <span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 font-bold">Active</span>
                      : <span className={`rounded-full px-2 py-0.5 font-bold ${isOld(u)?'bg-red-100 text-red-800':'bg-amber-100 text-amber-800'}`}>Awaiting activation{isOld(u)?' — 48h+':''}</span>}
                  </td>
                  <td className="px-3 py-2">
                    {!u.emailVerified && <button onClick={()=>activate(u.id)} className="rounded-full bg-navy text-white px-3 py-1 text-[0.65rem] font-bold">Activate</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted mt-2">{users.length} users · Role changes via the Admin API (PATCH /api/admin/users — superadmin-gated for superadmin).</p>
      </div>
      <div className="card p-6">
        <h3 className="font-display font-extrabold">System & Audit</h3>
        <p className="text-sm text-muted">Audit logs persisted to .data/db.json (or Postgres AuditLog). Export, retention 90 days.</p>
        <div className="mt-4 card p-0 overflow-hidden">
          <table className="w-full text-xs"><thead className="bg-navy text-white"><tr><th className="text-left px-3 py-1">Time</th><th className="text-left px-3 py-1">Action</th><th className="text-left px-3 py-1">Entity</th><th className="text-left px-3 py-1">User</th></tr></thead><tbody>{logs.length===0? <tr><td colSpan={4} className="px-3 py-4 text-center text-muted">No logs yet — submit a form to generate.</td></tr> : logs.map((l:any)=><tr key={l.id} className="border-t"><td className="px-3 py-1.5">{l.createdAt?.slice(0,19).replace('T',' ')}</td><td className="px-3 py-1.5">{l.action}</td><td className="px-3 py-1.5">{l.entity} {l.entityId?`#${l.entityId.slice(0,4)}`:''}</td><td className="px-3 py-1.5">{l.userId || 'anon'}</td></tr>)}</tbody></table>
        </div>
        <p className="text-xs text-muted mt-3">Backup: daily Postgres dump + .data/db.json file-json for dev. PWA: manifest + offline cache can be added via next-pwa (not yet — safe to add).</p>
      </div>
    </div>
  )
}

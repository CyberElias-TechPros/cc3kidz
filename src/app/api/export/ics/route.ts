import services from '@/data/services.json'
import events from '@/data/events.json'

function evLines(e: any){
  const time = (e.time || '8:00 AM')
  const hh = time.includes('6:00') ? 'T180000' : time.includes('3:00') ? 'T150000' : 'T080000'
  const lines = ['BEGIN:VEVENT', `SUMMARY:${e.title}`, `DTSTART:${(e.date||'2026-12-01').replace(/-/g,'')}${hh}`,
    `DESCRIPTION:${e.excerpt||''}`, `LOCATION:${e.venue||''}`, 'END:VEVENT']
  return lines
}
function toVcal(onlySlug?: string){
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//CC3//EN']
  if (onlySlug){
    const e = (events as any[]).find(x => x.slug === onlySlug)
    if (e) lines.push(...evLines(e))
  } else {
    for (const s of (services as any[])){
      lines.push('BEGIN:VEVENT')
      lines.push(`SUMMARY:${s.name}`)
      lines.push(`DTSTART:${s.day.slice(0,2).toUpperCase()}T080000`)
      lines.push(`DESCRIPTION:${s.description||s.name}`)
      lines.push('END:VEVENT')
    }
    for (const e of (events as any[])) lines.push(...evLines(e))
  }
  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}
export async function GET(req: Request){
  const slug = new URL(req.url).searchParams.get('event') || undefined
  const ics = toVcal(slug)
  const name = slug ? `cc3-${slug}.ics` : 'cc3.ics'
  const headers = { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': `attachment; filename="${name}"` }
  return new Response(ics, { headers })
}
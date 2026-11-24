import { SOCIALS } from "@/lib/content/site";
import saved from "./github-calendar.json";

const day = 86_400_000;
const monthLabel = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const dayLabel = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year:"numeric", timeZone: "UTC" });

async function readCalendar() {
  try {
    const response = await fetch("https://github.com/users/Hackerjedi666/contributions", {
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return saved;
    const html = await response.text();
    const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
    const dates = new Map<string,string>();
    for (const [cell] of html.matchAll(/<td\b[^>]*>/gi)) {
      const date = cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
      const level = cell.match(/data-level="([0-4])"/)?.[1];
      if (date && level) dates.set(date,level);
    }
    const sorted = [...dates.keys()].sort();
    const start = sorted[0];
    if (!total || sorted.length < 365 || sorted.length > 372 ||
      Date.parse(sorted.at(-1)!) - Date.parse(start) !== (sorted.length-1)*day) return saved;
    return { start, levels:sorted.map(date=>dates.get(date)).join(""), total:Number(total[1].replace(/,/g,"")) };
  } catch {
    return saved;
  }
}

export async function ContributionCalendar() {
  const {start, levels, total} = await readCalendar();
  const first = Date.parse(start);
  const offset = new Date(first).getUTCDay();
  const days = Array.from(levels,(level,i)=>({ date:new Date(first+i*day), level }));
  const end = days[days.length-1].date;
  const weeks = Math.ceil((offset+days.length)/7);
  return <figure className="contribution-calendar">
    <figcaption><div><h3>Contribution history</h3><p className="f-tag">{total.toLocaleString("en")} contributions · {dayLabel.format(days[0].date)} – {dayLabel.format(end)}</p></div>
      <a href={SOCIALS.github+"?tab=overview"} aria-label="View contribution history on GitHub">View on GitHub ↗</a></figcaption>
    <div className="calendar-months" aria-hidden="true" style={{gridTemplateColumns:"repeat("+weeks+",1fr)"}}>
      {days.map(({date},i) => date.getUTCDate()===1 && i<days.length-15 &&
        <span key={i} style={{gridColumn:Math.floor((i+offset)/7)+1}}>{monthLabel.format(date)}</span>)}
    </div>
    <div className="calendar-grid" aria-hidden="true">
      {Array.from({length:offset},(_,i)=><i key={"offset-"+i}/>)}
      {days.map(({date,level})=><i key={date.getTime()} data-level={level} title={dayLabel.format(date)+" · "+level+"/4 activity level"} />)}
    </div>
    <div className="calendar-key" aria-hidden="true">Less {["0","1","2","3","4"].map(level=><i key={level} data-level={level}/>)} More</div>
  </figure>;
}

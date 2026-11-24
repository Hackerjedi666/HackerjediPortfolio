import { CircledTerm } from "./circled-term";
import StatsCounter from "@/components/ui/stats-counter";
import { SecurityText } from "@/components/security-text";
import { CipherStage } from "./cipher-stage";
import { TOOLS, WRITING } from "@/lib/content/writing";
import { CAREER } from "@/lib/content/site";
import { PORTFOLIO_DATA } from "@/lib/content/portfolio-data";

export function Profile() {
  const credentialNames: Record<string, string> = { oscp: "OSCP", ecppt: "eCPPT", ejpt: "eJPT", cnd: "CND", iso27001: "ISO 27001" };
  return <section id="about" className="f-section profile">
    <div className="profile-story">
      <h2>About <em>me.</em></h2>
      <p className="bio-lead"><SecurityText text="I started in application security while studying computer science at Bennett University." /></p>
      <p className="f-note"><SecurityText text="Testing live systems taught me to follow a finding far enough to explain it to the person who has to fix it. That’s still how I write reports at OverWatch Labs." /></p>
      <p className="f-note"><SecurityText text="At Forensia, I ask a version of the same question. If someone flags a wallet, which transactions actually connect it to the activity? In my interviews, I get to ask other researchers how they make those calls." /></p>
    </div>
    <aside className="profile-record" aria-label="Career and qualifications">
      <h3>Experience &amp; education</h3>
      <ol>{CAREER.map(c => <li key={c.what}>
        <span className="f-tag">{c.when}</span><strong>{c.what}</strong><span><SecurityText text={c.role} /></span>
      </li>)}</ol>
      <h4 className="f-tag">Certifications</h4>
      <ul className="certs">{PORTFOLIO_DATA.certifications.map(c =>
        <li key={c.id}><abbr title={c.name}><SecurityText text={credentialNames[c.id] ?? c.id} /></abbr></li>)}</ul>
    </aside>
  </section>;
}

const practice = [
  {
    title: "Red teaming & EDR evasion", emphasis: "Red teaming",
    body: "On an assumed-breach engagement for a financial institution, I tested how far a compromised identity could reach. I study EDR evasion to understand which actions defenders can see and where their telemetry goes quiet.",
    link: "My assessment approach", href: WRITING.find(entry => entry.href.endsWith("/blog-assumed-breach"))!.href,
  },
  {
    title: "Digital forensics",
    body: "A file extension tells me what a file claims to be. Its signature, metadata and surrounding activity tell a fuller story. I use those clues to reconstruct events and document what the evidence supports.",
    link: "My article on file signatures", href: PORTFOLIO_DATA.articles.find(a => a.id === "malware-analysis-part2-why-file")!.url,
  },
  {
    title: "Web3 forensics", emphasis: "Web3 forensics",
    body: "I’m building Web3 Forensia around a question I keep coming back to. When two wallets appear connected, which transaction proves it? I trace the transfers and keep the evidence for each step.",
    link: "Explore Web3 Forensia", href: "https://web3.forensia.ai",
  },
  {
    title: "Security toolmaking",
    body: "When a check keeps coming up, I turn it into a tool. At OverWatch Labs I built a domain and email security checker, a static file analyzer and a web response inspector that other researchers can use.",
    link: "Try my domain security checker", href: TOOLS.find(entry => entry.href.endsWith("/check-your-domain-sec"))!.href,
  },
  {
    title: "Application security & code review",
    body: "One state programme covered more than 500 web applications and mobile APKs. I paired manual testing with source review to confirm findings, explain their impact and help the engineering teams prioritise fixes.",
    link: "Read about my code review process", href: WRITING.find(entry => entry.href.endsWith("/blog-sast-floor"))!.href,
  },
  {
    title: "Research & writing",
    body: "I like following a question into unfamiliar territory. Lately that’s meant exploring AI-assisted security work, formal verification and how the EVM runs a contract. I write up what I learn and interview the people doing the work.",
    link: "Read my published notes", href: "#research",
  },
];

export function Practice() {
  return <section id="practice" aria-labelledby="practice-title" className="f-section">
    <div className="assessment-band">
      <div><h2 id="practice-title">In the <em>field.</em></h2><p><SecurityText text="Offensive security assessments" /> completed</p></div>
      <StatsCounter value={500} suffix="+" className="assessment-count" />
      <p className="assessment-scope"><SecurityText text="Network penetration testing, source code review, web application penetration testing and red teaming." /></p>
    </div>
    <div className="practice">
    <div className="field-instrument">
      <figure className="rotor-plate">
        <CipherStage />
        <figcaption className="f-tag">Cipher rotor <span>Assembly study</span></figcaption>
      </figure>
    </div>
    <div className="field-entries">
      {practice.map(({title,body,link,href,emphasis}) => <article className="field-entry" key={title}>
        <h3>{emphasis ? <><CircledTerm text={emphasis} /><SecurityText text={title.slice(emphasis.length)} /></> : <SecurityText text={title} />}</h3><p><SecurityText text={body} /></p>
        <a className="f-inline" href={href}>{link} <span aria-hidden="true">↗</span></a>
      </article>)}
    </div>
    </div>
  </section>;
}

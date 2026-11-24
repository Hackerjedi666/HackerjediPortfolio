import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import { PORTFOLIO_DATA } from "@/lib/content/portfolio-data";
import { FolioMotion } from "./folio-motion";
import { Masthead } from "./masthead";
import { Profile, Practice } from "./profile";
import { WRITING } from "@/lib/content/writing";
import { ScreeningRoom } from "./screening-room";
import { EMAIL, META, SOCIALS } from "@/lib/content/site";
import { DISCLOSURE } from "@/lib/content/kala";
import { Navigation } from "./nav";
import { ReadingLibrary } from "./reading-library";
import { Repositories } from "./repositories";
import { SecurityText } from "@/components/security-text";
import { MorphText } from "@/components/ui/morph-text";
import "./folio.css";

export const revalidate = 3600;

const hack = localFont({ src: "./fonts/hack-mono-latin.ttf", variable: "--folio-hack", display: "swap", weight: "400" });
const featuredArticles = PORTFOLIO_DATA.articles.filter(a =>
  ["formal-verification-how-to-prove", "but-what-the-hell-is", "malware-analysis-part2-why-file"].includes(a.id)
);

export const metadata: Metadata = {
  title: "Abhimanyu Gupta · Security research, on and off chain",
  description: "Founder of OverWatch Labs, building Web3 Forensia. Security research, code and conversations from my practice.",
};

const projects = [
  {
    name: "Web3 Forensia", role: "On-chain investigations", image: "forensia-connections.jpg",
    alt: "Forensia’s connections view showing a USDC address and its transaction graph",
    url: "https://web3.forensia.ai",
    note: "I’m building a workspace where an investigator can follow a wallet, open the underlying transactions and see how much evidence supports a connection.",
  },
  {
    name: "OverWatch Labs", role: "Security practice",
    url: "https://overwatchlabs.ai",
    note: "I founded the lab to bring red teaming, application testing and source review together. I also build public tools there, including a checker for domain and email security.",
  },
];

function Arrow() { return <span className="f-arrow" aria-hidden="true">↗</span>; }

function Socials() {
  return <div className="f-links">{[["GitHub", SOCIALS.github], ["X", SOCIALS.twitter], ["LinkedIn", SOCIALS.linkedin]].map(([name,url]) =>
    <a key={name} href={url}>{name}&nbsp;<Arrow /></a>)}</div>;
}

export default function Portfolio() {
  return <div className={`folio ${hack.variable}`}><div aria-hidden="true" className="folio-atmosphere"><i /><i /></div><div aria-hidden="true" className="reading-progress" /><div className="f-wrap">
    <Navigation />
    <main id="top">
      <FolioMotion />
      <Masthead />
      <Practice />
      <Profile />
      <section id="work" className="f-section">
        <h2>Selected <em>work.</em></h2>
        <div className="f-projects">{projects.map(project => (
          <article className="f-project" key={project.name}>
            <div className="project-plate">
              {!project.image
                ? <video controls playsInline preload="none" poster="/folio/overwatch-film-poster.jpg" src="/folio/overwatch-labs-film.mp4" aria-label="OverWatch Labs studio film" />
                : <a href={project.url}><Image src={"/folio/" + project.image} alt={project.alt ?? ""} width={1200} height={645} sizes="(max-width: 700px) 92vw, 47vw" /></a>}
            </div>
            <a className="project-title" href={project.url}><div><p className="f-tag">{project.role}</p><h3>{project.name}</h3></div><Arrow /></a>
            <p className="f-note"><SecurityText text={project.note} /></p>
            {project.name === "Web3 Forensia" && <div className="case-links"><a href="https://web3.forensia.ai/cases">Case files ↗</a>
              {[["Bybit","bybit"],["Radiant","radiant"],["UNCX","uncx"]].map(([label,slug]) => <a key={slug} href={"https://web3.forensia.ai/cases/"+slug}>{label}</a>)}</div>}
          </article>
        ))}</div>
      </section>
      <section id="research" className="f-section">
        <div className="edition-heading"><h2>Research <em>notes.</em></h2><p className="f-note"><SecurityText text="I study AI in offensive security. Where can it save a researcher time, and which findings still need a human check?" /></p></div>
        <div className="journal-grid">
          <a className="disclosure-cover" data-reading="CVE-2025-56459 · Electron renderer disclosure" href={DISCLOSURE.writeup}>
            <div className="orbital-engraving" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{transform:"rotate("+i*15+"deg)"}} />)}</div>
            <span className="f-tag">Published disclosure · {DISCLOSURE.id}</span>
            <h3>Inside a privileged <em>Electron renderer.</em></h3><span className="f-inline">Read the disclosure <Arrow /></span>
          </a>
          <div className="journal-articles">{featuredArticles.map(article => <a className="f-row article-link" data-reading={article.title} href={article.url} key={article.id}>
            <small className="f-tag">Article on X · <time dateTime={article.date}>{article.date}</time></small>
            <strong>{article.title}</strong><Arrow /></a>)}</div>
        </div>
        <div className="method-links">{WRITING.slice(0,2).map(entry=><a key={entry.href} data-reading={entry.title} href={entry.href}>{entry.title} <Arrow /></a>)}</div>
      </section>
      <ReadingLibrary />
      <ScreeningRoom />
      <Repositories />
    </main>
    <footer className="folio-footer" id="contact">
      <div className="footer-invite">
        <h2><span className="sr-only">Get in touch for research, interviews or assessments</span><span aria-hidden="true">Let’s talk</span>
          <MorphText words={["research.", "interviews.", "assessments."]} /></h2>
        <div className="footer-channel"><p className="f-tag">Direct contact</p><a className="footer-email" href={"mailto:"+EMAIL}>{EMAIL} <Arrow /></a></div>
      </div>
      <div className="footer-signature"><span>{META.name} <i>·</i> India</span><Socials /><a className="top-link" href="#top">Back to top ↑</a></div>
    </footer>
  </div></div>;
}

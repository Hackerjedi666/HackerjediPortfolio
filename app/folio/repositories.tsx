import { Suspense } from "react";
import { ContributionCalendar } from "./contribution-calendar";
import { SecurityText } from "@/components/security-text";
import { FileCode2, Folder, GitBranch, FolderGit2 } from "lucide-react";
import { SOCIALS } from "@/lib/content/site";

const repositories = [
  { name: "MEV-Gladiator", topic: "On-chain systems", language: "TypeScript", note: "A searcher competition on Monad testnet. The coordinator runs the rounds and the dashboard follows the competitors.", paths: ["dashboard/", "coordinator/", "contracts/"] },
  { name: "whatIsMyFile", topic: "File forensics", language: "Python", note: "A file identification tool. Open the Python package to explore the implementation, or browse the tests alongside it.", paths: ["whatismyfile/", "tests/", "pyproject.toml"] },
  { name: "Honeypot", topic: "Network observation", language: "Python", note: "One of my early experiments in observing unsolicited connections. The project pairs a small Python service with a web interface.", paths: ["honeypot.py", "template/", "requirements.txt"] },
  { name: "CloudSecurityProjects", topic: "Cloud security", language: "Fork", note: "A collection I forked to explore cloud identity, centralized logging and threat modeling through individual projects.", paths: ["01-iam-cross-account-access/", "05-centralized-logging/", "08-threat-modeling/"] },
];

export function Repositories() {
  return <section className="f-section" id="code">
    <div className="edition-heading"><h2>From my <em>GitHub.</em></h2><a className="f-inline" href={SOCIALS.github}>@Hackerjedi666 ↗</a></div>
    <fieldset className="repo-browser"><legend className="sr-only">Explore a repository</legend>
      {repositories.map((repo,i) => {
        const url = SOCIALS.github + "/" + repo.name;
        return <div className="repo-item" key={repo.name}>
          <input id={"repository-"+i} type="radio" name="featured-repo" defaultChecked={i===0} className="repo-radio sr-only" />
          <label htmlFor={"repository-"+i}><FolderGit2 size={19}/><span>{repo.name}</span><span aria-hidden="true">›</span></label>
          <article className="repo-detail">
            <p className="f-tag"><SecurityText text={repo.topic} /> · {repo.language}</p>
            <h3>{repo.name}</h3><p className="f-note"><SecurityText text={repo.note} /></p>
            <div className="repo-files"><span className="repo-branch"><GitBranch size={16}/>main</span>
              {repo.paths.map(path => {
                const directory = path.endsWith("/");
                const Icon = directory ? Folder : FileCode2;
                return <a key={path} href={url+(directory?"/tree/main/":"/blob/main/")+path.replace(/\/$/,"")}><Icon size={16}/>{path}</a>;
              })}
            </div><a className="f-inline" href={url}>View repository ↗</a>
          </article>
        </div>;
      })}
    </fieldset>
    <Suspense fallback={<div className="calendar-placeholder" aria-label="Loading contribution history" />}><ContributionCalendar /></Suspense>
  </section>;
}

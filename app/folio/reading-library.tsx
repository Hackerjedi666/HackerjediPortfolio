import { SecurityText } from "@/components/security-text";
import index from "./reading-index.json";

export function ReadingLibrary() {
  return <section className="f-section library" id="blogs">
    <div className="edition-heading"><h2>Blogs <em>&amp; guides.</em></h2>
      <p className="f-note"><SecurityText text="Writing from OverWatch Labs and Forensia, alongside the guides I use to explain on-chain evidence." /></p>
    </div>
    {index.map(source => <details className="library-volume" key={source.url}>
      <summary><span>{source.name}</span><span className="volume-count">{source.entries.length} entries</span><span className="volume-toggle" aria-hidden="true">+</span></summary>
      <ul>{source.entries.map(article => <li key={article.url}><a href={article.url} data-reading={article.title}>{article.title}<span aria-hidden="true">↗</span></a></li>)}</ul>
      <a className="f-inline" href={source.url}>Open the full collection ↗</a>
    </details>)}
  </section>;
}

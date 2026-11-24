import { SecurityText } from "@/components/security-text";
import { CircledTerm } from "./circled-term";
import Image from "next/image";

export function Masthead() {
  return (
    <section className="mast" aria-labelledby="folio-title">
      <div className="mast-copy">
        <p className="f-kicker"><CircledTerm text="Offensive security researcher" /></p>
        <h1 id="folio-title">Abhimanyu<br /><em>Gupta.</em></h1>
        <p className="mast-intro"><SecurityText text="I founded OverWatch Labs and I’m building Web3 Forensia. I also take a microphone to the people behind the research." /></p>
        <div className="mast-actions">
          <a className="f-cta" href="#practice">Explore my practice <span aria-hidden="true">↓</span></a>
          <a className="f-inline" href="#conversations">Watch the films <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="mast-print"><div className="mast-photo">
        <Image src="/folio/abhimanyu-portrait.webp" width={1200} height={1600} preload sizes="(max-width: 700px) 94vw, 42vw" alt="Abhimanyu Gupta in a tan jacket and black hoodie, seated at his laptop" />
      </div></div>
    </section>
  );
}

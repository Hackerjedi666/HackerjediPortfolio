"use client";

import { SecurityText } from "@/components/security-text";
import Image from "next/image";
import { useRef, useState } from "react";

type Film = { title: string; subject: string; video: string; poster: string; captions: string };

const solo: Film[] = [
  { title: "Black October", subject: "Series introduction · 0:44", video: "october", captions: "october", poster: "october" },
  { title: "PHP2Shell", subject: "Two bugs in PHP · 1:34", video: "php", captions: "php", poster: "php" },
  { title: "Inside LiteLLM", subject: "A software supply chain · 1:50", video: "litellm", captions: "litellm", poster: "litellm" },
];
const guests: Film[] = [
  { title: "Farouk Elalem", subject: "How AI changes learning security", video: "farouk-ai-excerpt", captions: "farouk-ai", poster: "farouk-interview" },
  { title: "Carlos Alegre", subject: "Learning security for free", video: "carlos", captions: "carlos", poster: "carlos" },
  { title: "Jeffrey Scholz", subject: "What makes a good AI tutor?", video: "jeffrey", captions: "jeffrey", poster: "jeffrey" },
  { title: "Mario", subject: "The freelance trade-off", video: "mario", captions: "mario", poster: "mario" },
];

export function ScreeningRoom() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Film | null>(null);

  function filmLink(film: Film) {
    return <a className="film-tile" key={film.video} href={'/folio/' + film.video + '.mp4'}
      aria-label={'Play ' + film.title + ' · ' + film.subject}
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
        event.preventDefault();
        setActive(film);
        dialog.current.showModal();
      }}>
      <div className="film-still">
        <Image src={'/folio/' + film.poster + '.jpg'} alt="" fill sizes="(max-width: 700px) 46vw, 24vw" />
        <span className="play-disc" aria-hidden="true">▶</span>
      </div>
      <strong>{film.title}</strong><span className="tile-subject">{film.subject}</span>
    </a>;
  }

  return <section id="conversations" className="f-section films">
    <header className="film-overture">
      <div className="film-scene">
        <div className="film-scene-back" aria-hidden="true">
          <Image src="/folio/farouk-interview.jpg" alt="" fill sizes="(max-width: 768px) 96vw, 88vw" />
        </div>
        <div className="film-cutaway film-cutaway-solo" aria-hidden="true">
          <Image src="/folio/october.jpg" alt="" fill sizes="(max-width: 768px) 23vw, 13vw" />
        </div>
        <div className="film-cutaway film-cutaway-guest" aria-hidden="true">
          <Image src="/folio/jeffrey.jpg" alt="" fill sizes="(max-width: 768px) 28vw, 19vw" />
        </div>
        <div className="film-scene-type">
          <h2>On <em>camera.</em></h2>
          <a href="#film-library" className="f-cta">Browse films <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </header>
    <div className="solo-shelf" id="film-library">
      <div className="series-intro">
        <p className="f-tag">Solo series</p><h3>Black<br /><em>October.</em></h3>
        <p className="f-note"><SecurityText text="A month of security incidents, told on camera. I follow the stories behind the headlines, from PHP to an AI software supply chain." /></p>
      </div>
      <div className="solo-reels">{solo.map(filmLink)}</div>
    </div>
    <div className="interview-head"><h3>RareWeek interviews</h3><p className="f-note"><SecurityText text="Four researchers on learning the craft, teaching it and making a living from it." /></p></div>
    <div className="interview-reels">{guests.map(filmLink)}</div>
    <dialog ref={dialog} className="screening-dialog" aria-labelledby="screening-title"
      onClose={() => setActive(null)} onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}>
      {active && <div className="screening-player">
        <header><div><p className="f-tag">{active.subject}</p><h3 id="screening-title">{active.title}</h3></div>
          <button type="button" autoFocus onClick={() => dialog.current?.close()}>Close ×</button></header>
        <video key={active.video} autoPlay controls playsInline preload="metadata" aria-label={active.title} src={'/folio/' + active.video + '.mp4'}>
          <track kind="captions" srcLang="en" label="English" src={'/folio/' + active.captions + '.vtt'} />
        </video>
      </div>}
    </dialog>
  </section>;
}

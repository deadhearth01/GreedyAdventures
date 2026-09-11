"use client";

import { useRef, useState, useEffect } from "react";
import site from "@/data/catalog/site";
import { instagramReels } from "@/data/instagramReels";
import ArrowUpRight from "@/components/icons/ArrowUpRight";

// Editorial covers use existing client photos; the original reel plays on demand.
const covers = ["/img/client/first-chat.webp", "/img/client/team.webp", "/img/client/instructor-with-customer.webp"];
const account = site.social?.find(s => s.name === "Instagram")?.url || "https://instagram.com/greedy_adventures";
const handle = `@${account.replace(/\/+$/, "").split("/").pop()}`;

export default function InstagramWall({ reels = instagramReels }) {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (active) dialog.current?.showModal();
    else if (dialog.current?.open) dialog.current.close();
  }, [active]);
  const close = () => { setActive(null); trigger.current?.focus(); };
  if (!reels.length) return null;
  return <section className="reelJournal" aria-labelledby="reel-journal-title">
    <div className="container">
      <div className="reelJournal__head">
        <div><h2 id="reel-journal-title">Less scrolling.<br /><em>More living.</em></h2></div>
        <div><p>A glimpse of the days we keep coming back for.</p><a className="button px-30 h-50 -blue-1 bg-white text-dark-1" href={account} target="_blank" rel="noopener noreferrer">Follow {handle}<i className="icon-arrow-top-right ml-15" aria-hidden="true" /></a></div>
      </div>
      <div className="reelJournal__grid">
        {reels.map((code, index) => <article className="reelJournal__card" key={code}>
          <button className="reelJournal__preview" onClick={event => { trigger.current = event.currentTarget; setActive(code); }} aria-label={`Watch Greedy Adventures Instagram reel ${index + 1}`} aria-haspopup="dialog">
            <img src={covers[index % covers.length]} alt="" width="1400" height="934" loading="lazy" />
            <span className="reelJournal__badge"><i className="icon-instagram" aria-hidden="true" /> FROM THE CREW</span>
            <span className="reelJournal__play" aria-hidden="true">▶</span>
            <span className="reelJournal__watch">Watch the reel<ArrowUpRight size={20} /></span>
          </button>
        </article>)}
      </div>
    </div>
    <dialog ref={dialog} className="reelDialog" onCancel={event => { event.preventDefault(); close(); }} onClose={close} onClick={event => { if (event.target === dialog.current) close(); }} aria-labelledby="reel-dialog-title">
      <div className="reelDialog__head"><h3 id="reel-dialog-title">From {handle}</h3><button onClick={close} aria-label="Close reel">×</button></div>
      {active && <>
        <div className="reelDialog__player" data-lenis-prevent><iframe src={`https://www.instagram.com/reel/${active}/embed/`} title="Greedy Adventures Instagram reel" allow="encrypted-media; picture-in-picture; fullscreen" /></div>
        <div className="reelDialog__footer"><p>For the full reel, or if the player does not load:</p><a href={`https://www.instagram.com/reel/${active}/`} target="_blank" rel="noopener noreferrer">Watch on Instagram <ArrowUpRight size={18} /></a></div>
      </>}
    </dialog>
  </section>;
}

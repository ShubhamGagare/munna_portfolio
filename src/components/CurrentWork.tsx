import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { currentWork } from "@/data/currentWork";
import type { PortfolioMode } from "@/hooks/use-portfolio-mode";

const sectionCopy = {
  professional: ["Current and independent work", "A look at what I’m working on now, alongside prototypes I’ve built and tested."],
  bro: ["What’s on my workbench", "A few things I’m building, testing, and figuring out as I go."],
  munna: ["Abhi kya bana raha hoon", "Kuch kaam chalu hai, kuch prototype test kiye hain. Har project ka status saath mein hai, bhai."],
};

export default function CurrentWork({ mode }: { mode: PortfolioMode }) {
  const [heading, intro] = sectionCopy[mode];
  const [featured, ...rest] = currentWork;
  return <section className="page-width section-space section-divider" id="current-work" aria-labelledby="current-work-heading">
    <div className="section-heading"><p className="eyebrow">THE WORKBENCH</p><h2 id="current-work-heading" className="section-title">{heading}</h2><p className="section-description">{intro}</p></div>
    <article className="engineering-card" style={{ marginBottom: "1rem" }}>
      <div className="project-topline"><span>{featured.area}</span><span className="status-label">{featured.status}</span></div>
      <h3><Link to={`/notes/${featured.slug}`}>{featured.title}</Link></h3><p>{featured.summary}</p>
      <p className="project-tech">{featured.tags.join(" · ")}</p>
      <Link className="text-link" to={`/notes/${featured.slug}`}>Read about the harness <ArrowUpRight size={16} /></Link>
    </article>
    <div className="engineering-grid">{rest.map(note => <article className="engineering-card" key={note.slug}>
      <div className="project-topline"><span>{note.area}</span><span className="status-label">{note.status}</span></div>
      <h3><Link to={`/notes/${note.slug}`}>{note.title}</Link></h3><p>{note.summary}</p>
      <p className="project-tech">{note.tags.join(" · ")}</p>
      <Link className="text-link" to={`/notes/${note.slug}`} aria-label={`Read project note: ${note.title}`}>Read project note <ArrowUpRight size={16} /></Link>
    </article>)}</div>
  </section>;
}

import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { currentWork } from "@/data/currentWork";
import CaseHeader from "@/components/CaseHeader";
import { usePortfolioMode } from "@/hooks/use-portfolio-mode";
import NotFound from "@/pages/NotFound";

export default function WorkNote() {
  const { slug } = useParams();
  const [mode, setMode] = usePortfolioMode();
  const note = currentWork.find(item => item.slug === slug);
  useEffect(() => {
    const before = document.title;
    if (note) document.title = `${note.title} | Shubham Gagare`;
    window.scrollTo(0, 0);
    return () => { document.title = before; };
  }, [note]);
  if (!note) return <NotFound />;
  return <div className="portfolio-shell" data-tone={mode}>
    <a className="skip-link" href="#note-main">Skip to project note</a>
    <CaseHeader mode={mode} setMode={setMode} />
    <main id="note-main" className="page-width case-main">
      <div className="case-hero"><p className="eyebrow">{note.area} · {note.status}</p><h1>{note.title}</h1>
        <p className="case-intro">{note.summary}</p>
        <div className="tag-list">{note.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
      <figure className="case-workflow"><figcaption>Workflow overview</figcaption><ol>{note.steps.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol></figure>
      <div className="case-sections">{note.detail.map(([title, paragraph], i) => <section className="case-section" key={title}><h2><span>0{i + 1}</span>{title}</h2><div><p>{paragraph}</p></div></section>)}</div>
      <footer className="case-footer">
        <Link className="text-link" to="/#current-work" onClick={() => requestAnimationFrame(() => document.getElementById("current-work")?.scrollIntoView())}><ArrowLeft size={16} /> Back to the workbench</Link>
        {note.demo && <a className="text-link" href={note.demo} target="_blank" rel="noopener noreferrer">Open public prototype <ArrowUpRight size={16} /></a>}
      </footer>
    </main>
  </div>;
}

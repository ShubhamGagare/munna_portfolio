import { useId, useState } from "react";
import { Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDown, ArrowUpRight, BookOpen, Brain, Code2, Download, Github, Linkedin, Mail, Maximize2, Minimize2, PenTool, Sparkles, X } from "lucide-react";
import { currentWork } from "@/data/currentWork";
import { aiCaseStudies } from "@/data/aiCaseStudies";
import { certification, copy, engineeringProjects, experience } from "@/data/portfolio";
import ModeSwitch from "@/components/ModeSwitch";
import { usePortfolioMode } from "@/hooks/use-portfolio-mode";
import "./work-map.css";
import { ProjectIllustration, RouteLandmark, WorkRoute } from "./WorkMapIllustrations";

const origins = {
  kforce: {name: "Kforce", short: "Kforce", mark: "KF"},
  siyara: {name: "Siyaratech Innovations", short: "Siyaratech", mark: "SI", image: "/work-map-art/siyara-reference-mark.webp"},
  parentpay: {name: "ParentPay Group", short: "ParentPay", mark: "PP", image: "/parentpay.png"},
  volante: {name: "Volante Technologies", short: "Volante", mark: "VT", image: "/vol-logo.png"},
  independent: {name: "Independent project", short: "Independent", mark: "SG"},
  public: {name: "Personal / public repository", short: "Public repo", mark: "GH"},
  client: {name: "Client design work; employer not documented", short: "Client work", mark: "C"},
  unconfirmed: {name: "Work context not confirmed", short: "Unconfirmed", mark: "?"},
} satisfies Record<string, {name: string; short: string; mark: string; image?: string}>;
type OriginKey = keyof typeof origins;
const noteOrigins: Record<string, OriginKey> = {
  "ai-harness": "kforce", "web-accessibility": "kforce", "requirements-to-stories": "kforce",
  bhai: "independent", curio: "independent", "weave-atlas": "independent",
  "ritika-travel": "independent", "a2-physiocare": "client",
};
const engineeringOrigins: Record<string, OriginKey> = {
  "Construction & Real Estate ERP": "siyara", "CRM & Dynamic Form Engine": "siyara",
  "TechDiveHub AI": "siyara", "AI Sales Agent": "siyara", "AI WhatsApp Commerce": "siyara",
  Consortium: "siyara",
};

export function careerElapsed(now = new Date()) {
  const months = Math.max(0, (now.getFullYear() - 2019) * 12 + now.getMonth() - 2 - (now.getDate() < 5 ? 1 : 0));
  return { years: Math.floor(months / 12), months: months % 12 };
}

function OriginMark({origin}: {origin: OriginKey}) {
  const item: {name: string; short: string; mark: string; image?: string} = origins[origin];
  return <span className="wm-origin-mark" data-company={origin} aria-hidden="true">{item.image ? <img src={item.image} alt="" loading="lazy"/> : item.mark}</span>;
}

type Project = {
  title: string;
  origin?: OriginKey;
  label: string;
  status?: string;
  summary: string;
  detail: {heading: string; text: string}[];
  tags?: string[];
  url?: string;
  external?: boolean;
  image?: string;
  imageAlt?: string;
  steps?: string[];
};

const note = (slug: string): Project => {
  const data = currentWork.find(item => item.slug === slug)!;
  return { title: data.title, origin: noteOrigins[slug] ?? "unconfirmed", label: data.area, status: data.status, summary: data.summary,
    detail: data.detail.map(([heading, text]) => ({ heading, text })), tags: data.tags,
    steps: data.steps, url: "/notes/" + slug };
};
const ai = (slug: string): Project => {
  const data = aiCaseStudies.find(item => item.slug === slug)!;
  return { title: data.title, origin: "kforce", label: "Kforce / Applied AI", summary: data.summary,
    detail: data.sections.map(section => ({ heading: section.title, text: [...section.paragraphs, ...(section.items ?? [])].join(" ") })),
    tags: data.tags, steps: data.steps, url: "/work/" + slug };
};
const engineering = (title: string): Project => {
  const data = engineeringProjects.find(item => item.title === title)!;
  return { title: data.title, origin: engineeringOrigins[title] ?? "unconfirmed", label: data.category, status: data.status,
    summary: data.description, detail: [{heading: "Product context", text: data.description}, {heading: "Stack", text: data.tech}],
    tags: data.tech.split(" / "), url: data.link || undefined, external: data.link.startsWith("https://") };
};
const design: Project[] = [
  {title: "SIMS Take Register", origin: "parentpay", label: "ParentPay / School operations", summary: "Research and design for a modern school attendance workflow, including meal choices and UK attendance codes.", detail: [{heading: "Contribution", text: "Designed attendance workflows with UK school staff, product and engineering teams."}, {heading: "Recognition", text: "Best Team Award in 2023 for Take Register delivery."}], tags: ["Research", "Interaction design"], image: "/take-register.png", imageAlt: "Take Register project interface", url: "/take-register"},
  {title: "Fire Register", origin: "parentpay", label: "ParentPay / School safety", summary: "A digital fire register experience to help staff take attendance during evacuation and review missing pupils.", detail: [{heading: "Design problem", text: "A paper-based evacuation register makes it hard to coordinate attendance and identify missing pupils in a timely way."}], tags: ["User research", "Product design"], image: "/fire.png", imageAlt: "Fire Register project visual", url: "/fire-register"},
  {title: "Big Market", origin: "client", label: "Grocery experience redesign", summary: "Redesigned a local grocery shopping experience around product variety, shopping convenience and delivery.", detail: [{heading: "Design challenge", text: "The growing platform had become complex to navigate; the redesign addressed the experience of finding and ordering groceries."}], image: "/bm-portfolio.png", imageAlt: "Big Market portfolio visual", url: "/big-market"},
  note("web-accessibility"),
];
const volante: Project = {title: "VolPay Test Suite", origin: "volante", label: "Volante / Enterprise payments", summary: "Enterprise Java and AngularJS development, with automation tools reducing tester effort.", detail: [{heading: "Engineering contribution", text: "Built AngularJS interfaces and Java services across VolPay releases."}, {heading: "Impact", text: "Designed automation tools that reduced tester effort by approximately 40%, as documented in the existing portfolio."}], tags: ["Java", "AngularJS", "QA automation"], image: "/testsuite.png", imageAlt: "VolPay test suite project visual", url: "/volpay-testsuite"};
const visual: Project[] = [
  {title: "HandCraftUI", origin: "independent", label: "Design system / React library", summary: "A handmade visual language for reusable React components: code with the character of a sketchbook.", detail: [{heading: "The idea", text: "I created HandCraftUI, a reusable React component library with a hand-drawn visual language. Its card and button components appear in my portfolio."}], tags: ["React","TypeScript","Design systems"], url: "https://www.npmjs.com/package/handcraft-ui", external: true},
  {title: "My little world", origin: "independent", label: "Personal illustration", summary: "An illustrated view of my interests in engineering, design, learning and life outside work.", detail: [{heading: "Beyond work", text: "The existing portfolio illustration connects the person, projects and interests behind the work. Explore the full artwork here."}], image: "/images/shubham-world.png", imageAlt: "Illustrated personal workspace"},
  {title: "SG personal mark", origin: "independent", label: "Personal identity", summary: "One of the personal logo assets from my existing portfolio.", detail: [{heading: "Mark", text: "An existing personal monogram used in the portfolio assets. This is a personal identity study, not a client branding case study."}], image: "/SG-logo-2.png", imageAlt: "SG monogram"},
];

/* Selected real local projects and original, public repository experiments.
   Metadata-only or template-only repositories are not presented as complete products. */
const launcher: Project = {
  title:"Chivoo Launcher",origin:"independent",label:"Independent / Android",status:"On-device pilot",
  summary:"An intention-first Android launcher that makes goals, conversations and intentional app access the home experience.",
  detail:[{heading:"What I built",text:"A native Home launcher with a scrolling intention wheel, haptic navigation, local memory and an on-device conversation surface. The latest pilot runs on my Galaxy S25."},{heading:"On-device direction",text:"Gemini Nano, local model support and on-device voice are integrated into an offline-first experience. Model availability and voice languages depend on the phone."},{heading:"Boundary",text:"This is a local prototype. Operator Lab is separate; the launcher does not claim unrestricted mobile control."}],
  tags:["Android","On-device AI","Product engineering"]
};
const operator: Project = {
  title:"Chivoo Operator Lab",origin:"independent",label:"Independent / Agent systems",status:"Controlled lab prototype",
  summary:"Exploring a permission-conscious offline Android agent harness for understanding screens and taking bounded actions.",
  detail:[{heading:"Architecture",text:"Separate Android app with policy, domain, orchestration, skill, model and voice modules. Local-model and controlled test fixtures explore how an agent might reason about and operate a device."},{heading:"Current scope",text:"A lab prototype for limited, validated actions. Full arbitrary app control and persistent autonomous operation are not claimed."}],
  tags:["Android","Agent harness","Offline models","Verification"]
};
const lifeos: Project = {
  title:"Life OS",origin:"independent",label:"Independent / Personal decision tools",status:"Local-first MVP",
  summary:"A local-first Android and web assistant that recommends what to do next using energy, time, priority and deadlines.",
  detail:[{heading:"Implemented scope",text:"Today, Tasks, Calendar, Knowledge and review screens, with local persistence and a deterministic recommendation engine that exposes why it made a recommendation."},{heading:"Knowledge",text:"Local retrieval embeddings, tags, attachments and links between tasks and projects. The MVP is not a public deployment."}],
  tags:["Local-first","Android","SQLite","Retrieval"]
};
const tourDesk: Project = {
  title:"Ritika Tour Desk",origin:"independent",label:"Independent / Business tools",status:"Local v2 build",
  summary:"A tour planning workspace for package pricing, routes, hotels, documents and offline import/export.",
  detail:[{heading:"Implemented scope",text:"React/Vite tour operations planner with package calculations, route planning and document workflows. The code supports private Supabase-based account sync and local backup import/export."},{heading:"Status",text:"Delivery and local validation work; hosted operation is not claimed."}],
  tags:["React","Supabase","Business workflows"]
};
const matrimony: Project = {
  title:"Marathi Matrimony",origin:"independent",label:"Independent / Web application",status:"Local project",
  summary:"A Marathi matrimony website with profile management, structured filters and WhatsApp sharing.",
  detail:[{heading:"Architecture",text:"Next.js, TypeScript, Prisma and shadcn/ui. The project README describes profile management, filtering and profile-sharing workflows; production usage is not claimed."}],
  tags:["Next.js","TypeScript","Prisma"]
};
const coding: Project = {
  title:"Coding Mastery",origin:"independent",label:"Independent / Learning tools",status:"Learning repository",
  summary:"A structured engineering learning system organized into study paths and system-building concepts.",
  detail:[{heading:"Purpose",text:"My coding learning repository groups exercises and modules so I can follow concepts from implementation into the system behind them. It is a learning resource, not a deployed service."}],
  tags:["Engineering fundamentals","Learning"]
};
const eduTrack:Project={
  title:"EduTrack",origin:"public",label:"Public repository / Education",status:"Public exploration",
  summary:"A SIMS-inspired AI-based school information management exploration.",
  detail:[{heading:"Repository",text:"The original public repository describes a school information system inspired by SIMS, with an AI focus. It is a TypeScript repository and is presented as an exploration, not a production product."}],
  tags:["TypeScript","Education","Applied AI"],url:"https://github.com/ShubhamGagare/EduTrack",external:true
};
const intelliToggle:Project={
  title:"IntelliToggle",origin:"public",label:"Public repository / Frontend",status:"Frontend assignment",
  summary:"A frontend implementation and interface consistency exercise, with notes on pixel alignment and component spacing.",
  detail:[{heading:"Repository",text:"The public README identifies it as a frontend assignment and discusses spacing, button sizing and more consistent interactive UI. GitHub lists Vue as the primary language."}],
  tags:["Vue","UI engineering"],url:"https://github.com/ShubhamGagare/intellitoggle",external:true
};
const bank:Project={
  title:"Bank Dashboard",origin:"public",label:"Public repository / Financial UI",status:"Frontend assignment",
  summary:"A React/TypeScript dashboard exercise focused on component architecture and a maintainable frontend.",
  detail:[{heading:"Repository",text:"The public README discusses reusable components, React state management and API architecture. This is an assignment, not evidence of a deployed banking system."}],
  tags:["React","TypeScript","UI architecture"],url:"https://github.com/ShubhamGagare/bank-dashboard",external:true
};
const payments:Project={
  title:"Payment MERN",origin:"public",label:"Public repository / Payment learning",status:"Learning prototype",
  summary:"A basic Paytm-inspired payments learning repository; not a real payment service.",
  detail:[{heading:"Repository",text:"The public README explicitly describes building a basic version of Paytm. The repository is an engineering learning exercise, not a production payment integration."}],
  tags:["JavaScript","Payments exploration"],url:"https://github.com/ShubhamGagare/payment-MERN",external:true
};
const curio:Project={...note("curio"),detail:[...note("curio").detail,{heading:"Engineering",text:"An Android reading experience paired with a local workstation service. The local delivery path has been tested; ongoing unattended editions are still experimental."}]};
const atlas = note("weave-atlas");
const travel = note("ritika-travel");

const groups = [
  {id:"ai", label:"Applied AI", subtitle:"Make the machine useful.", color:"#6d7555", Icon:Brain, projects: [note("ai-harness"), launcher, ai("enterprise-ai-platform"), ai("conversational-benefits"), operator, engineering("TechDiveHub AI"), curio, lifeos, note("requirements-to-stories"), eduTrack, engineering("AI Sales Agent"), engineering("AI WhatsApp Commerce"), engineering("AI Marketing Agent")]},
  {id:"engineering", label:"Engineering", subtitle:"From rules to real products.", color:"#466c83", Icon:Code2, projects: [engineering("Construction & Real Estate ERP"), launcher, operator, engineering("CRM & Dynamic Form Engine"), engineering("TechDiveHub AI"), curio, lifeos, atlas, travel, tourDesk, volante, engineering("Consortium"), engineering("AI Sales Agent"), engineering("AI WhatsApp Commerce"), engineering("AI Marketing Agent"), eduTrack, matrimony, bank, intelliToggle, payments, coding]},
  {id:"design", label:"Product design", subtitle:"Start with the human.", color:"#a06c42", Icon:PenTool, projects: design},
  {id:"side", label:"Side projects", subtitle:"Ideas I couldn't put down.", color:"#926b86", Icon:Sparkles, projects:[launcher, curio, atlas, operator, note("bhai"), lifeos, travel, tourDesk, note("a2-physiocare"), matrimony, coding]},
  {id:"visual", label:"Visual notebook", subtitle:"A little more personality.", color:"#857344", Icon:BookOpen, projects:visual},
];

function ProjectThumb({project}: {project:Project}) {
  if (project.image) return <div className={`wm-thumbnail wm-img wm-framed ${project.title === "SG personal mark" ? "wm-mark" : ""}`}>
    <img src={project.image} alt={project.imageAlt || ""} loading="lazy" />
    <span className="wm-art-stamp"><ProjectIllustration title={project.title}/></span>
  </div>;
  return <div className="wm-thumbnail wm-illustrated"><ProjectIllustration title={project.title}/><span className="wm-art-caption">Concept sketch</span></div>;
}

function WorkCard({project, onOpen}: {project:Project; onOpen:() => void}) {
  const origin = project.origin ?? "unconfirmed";
  const tooltipId = useId();
  return <button type="button" className="wm-project" onClick={onOpen} aria-label={`Explore ${project.title}`} aria-describedby={tooltipId}>
    <ProjectThumb project={project} />
    <div className="wm-project-info"><span className="wm-project-title">{project.title}</span><ArrowUpRight aria-hidden="true" size={15}/></div>
    <span className="wm-project-label">{project.status || project.label}</span>
    <span className="wm-origin" data-origin={origin}><OriginMark origin={origin}/><span className="wm-origin-short" aria-hidden="true">{origins[origin].short}</span><span id={tooltipId} className="wm-origin-tooltip" role="tooltip">{origins[origin].name}</span></span>
  </button>;
}

export default function WorkMap() {
  const [mode, setMode] = usePortfolioMode();
  const text = copy[mode];
  const career = careerElapsed();
  const [selected, setSelected] = useState<Project | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [allGroups, setAllGroups] = useState<string[]>([]);
  const [lastTrigger, setLastTrigger] = useState<HTMLElement|null>(null);
  const open = (project:Project) => {
    setLastTrigger(document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setExpanded(false);
    setSelected(project);
  };
  return <div className="wm-shell" data-tone={mode}>
    <a className="skip-link" href="#work-map">Skip to work</a>
    <header className="wm-header wm-width">
      <Link className="wm-brand" to="/" aria-label="Shubham Gagare, portfolio home"><span>sg.</span><strong>Shubham Gagare</strong></Link>
      <nav aria-label="Portfolio navigation"><ModeSwitch mode={mode} onChange={setMode}/><a className="wm-outline" href="/Shubham_Gagare_4_Page_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume <Download size={15}/></a></nav>
    </header>
    <main className="wm-width">
      <section className="wm-hero">
        <div className="wm-intro">
          <p className="wm-kicker">ENGINEERING <span/> DESIGN <span/> APPLIED AI</p>
          <p className="wm-greeting">{text.hello}</p><h1>{text.hero}<br/><em>{text.heroAccent}</em></h1>
          <p className="wm-hero-copy">{text.intro}</p>
          <a className="wm-hero-link" href="#work-map">{text.workCta} <ArrowDown size={18}/></a>
          <span className="wm-career-count" aria-label={`${career.years} years and ${career.months} months since starting my career on 5 March 2019`}><strong>{career.years} years {career.months} months</strong><small>Since March 2019</small></span>
        </div>
        <figure className="wm-portrait">
          <div className="wm-photo"><img src="/images/shubham-portrait.jpeg" alt="Shubham Gagare" width={931} height={1153}/></div>
          <figcaption>{text.note}</figcaption>
        </figure>
      </section>
      <section className="wm-map" id="work-map" aria-labelledby="map-heading">
        <div className="wm-map-heading"><div><p className="wm-kicker">THE WORK MAP / 01</p><h2 id="map-heading">{text.work}</h2></div><p>{mode === "professional" ? text.workIntro : mode === "munna" ? "Bhai, ek raasta chuno. Har project ki apni kahaani hai." : "Pick a thread. Open a project to read its story."}</p></div>
        <div className="wm-group-grid">
          <WorkRoute />
          {groups.map((group,index) => {
            const showingAll = allGroups.includes(group.id);
            const visible = showingAll ? group.projects : group.projects.slice(0,3);
            return <section key={group.id} className="wm-group" style={{"--branch-color":group.color,"--node-offset":`${[23,40,45,27,12][index]}px`} as React.CSSProperties} aria-labelledby={`wm-${group.id}`}>
              <div className="wm-group-heading"><div className="wm-branch-illustration"><img src={`/work-map-art/${group.id}.webp`} alt="" width={240} height={150} /></div><div className="wm-branch-text"><span className="wm-group-index">0{index + 1} /</span><group.Icon size={24} strokeWidth={1.55} aria-hidden="true"/><h3 id={`wm-${group.id}`}>{group.label}</h3><p>{group.subtitle}</p></div></div>
              <div className="wm-node-field"><span className="wm-node"/><div className="wm-mobile-landmark"><RouteLandmark kind={index === 0 ? "leaf" : index === 1 ? "tree" : index === 2 ? "book" : index === 3 ? "hills" : "leaf"}/></div></div>
              <div className="wm-project-list">
                {visible.map(project => <WorkCard key={project.title} project={project} onOpen={() => open(project)}/>)}
                {group.id === "visual" && <a className="wm-more wm-gallery-link" href="#brand-gallery">Brand &amp; logo gallery <ArrowDown size={14}/></a>}
                {group.projects.length > 3 && <button type="button" className="wm-more" aria-expanded={showingAll} onClick={()=>setAllGroups(previous => showingAll ? previous.filter(id => id !== group.id) : [...previous,group.id])}>{showingAll?"Show fewer":`+ ${group.projects.length - 3} more projects`}</button>}
              </div>
            </section>;
          })}
        </div>
        <p className="wm-map-caption">{mode === "munna" ? "Build. Design. Seekho. Phir se." : "Always exploring, always learning. The dots keep connecting."}</p><p className="wm-map-note">Projects can span several threads. Illustrations are conceptual sketches, not screenshots. <a href="https://github.com/ShubhamGagare?tab=repositories" target="_blank" rel="noopener noreferrer">Browse my GitHub repositories <ArrowUpRight size={13}/></a></p>
      </section>
      <section className="wm-brand-gallery" id="brand-gallery" aria-labelledby="brand-gallery-title">
        <div className="wm-gallery-intro"><p className="wm-kicker">VISUAL NOTEBOOK / BRAND IDENTITY</p><h2 id="brand-gallery-title">Marks with meaning.</h2><p>A separate shelf for brand and logo design. Original artwork is shown where available; the public reference is marked for confirmation.</p></div>
        <div className="wm-logo-grid">
          <figure className="wm-logo-item"><button className="wm-logo-art wm-a2-art" type="button" onClick={()=>open({title:"A² Physiocare",label:"Brand identity / Supplied artwork",summary:"A teal A and spine with a warm orange ribbon and supporting hand: Heal · Align · Move.",detail:[{heading:"Original artwork",text:"The supplied A² Physiocare logo is preserved as-is, including the lettering, colour palette and tagline."}],image:"/work-map-art/a2-physiocare-brand.png",imageAlt:"A² Physiocare teal A and spine, orange superscript two and hand, Heal Align Move"})} aria-label="Enlarge A2 Physiocare logo"><img src="/work-map-art/a2-physiocare-brand.png" alt="A² Physiocare teal and orange logo, Heal Align Move" width={1254} height={1254} loading="lazy"/></button><figcaption><strong>A² Physiocare</strong><span>Supplied brand artwork</span></figcaption></figure>
          <figure className="wm-logo-item"><button className="wm-logo-art wm-ritika-art" type="button" onClick={()=>open({title:"Ritika Tours and Travels",label:"Brand artwork / Landscape identity",summary:"A warm travel identity with mountain silhouettes, a winding road, sun and gold accents.",detail:[{heading:"Brand artwork",text:"The saved landscape brand artwork is shown in full here. The compact gallery version presents the same emblem and English wordmark in a stacked arrangement for readability; it is not a new logo design."}],image:"/work-map-art/ritika-brand-original.png",imageAlt:"Ritika Tours and Travels landscape brand artwork with mountain, sun and winding road emblem"})} aria-label="Enlarge Ritika Tours and Travels brand artwork"><svg className="wm-ritika-emblem" viewBox="85 25 260 270" aria-hidden="true"><image href="/work-map-art/ritika-brand-original.png" width={1786} height={321}/></svg><svg className="wm-ritika-lockup" viewBox="372 42 430 195" aria-hidden="true"><image href="/work-map-art/ritika-brand-original.png" width={1786} height={321}/></svg></button><figcaption><strong>Ritika Tours and Travels</strong><span>Landscape identity · brand artwork</span></figcaption></figure>
          <figure className="wm-logo-item wm-logo-reference"><div className="wm-logo-art wm-siyara-art"><img className="wm-siyara-mark" src="/work-map-art/siyara-reference-mark.webp" alt="Current Siyaratech website symbol" loading="lazy"/><img className="wm-siyara-wordmark" src="/work-map-art/siyara-reference-wordmark.webp" alt="Current Siyara Tech Innovations website wordmark" loading="lazy"/></div><figcaption><strong>Siyara Tech / Siyaratech</strong><span>Current public website reference. Confirm this is my original design before publication.</span><a href="https://www.siyaratechin.com/" target="_blank" rel="noopener noreferrer" className="wm-logo-source">Official website <ArrowUpRight size={12}/></a></figcaption></figure>
          <figure className="wm-logo-item"><button className="wm-logo-art wm-devspirit-art" type="button" onClick={()=>open({title:"Devspirit Softtech",label:"Brand identity / Uploaded lockup",summary:"The full Devspirit Softtech visual identity, including the AI ERP & Management Systems tagline.",detail:[{heading:"Original reference",text:"This is the exact uploaded logo artwork, preserved without redrawing or substituting the mark."}],image:"/work-map-art/devspirit-logo.png",imageAlt:"Devspirit Softtech original uploaded colorful symbol, wordmark and tagline"})} aria-label="Enlarge Devspirit Softtech original logo"><img src="/work-map-art/devspirit-logo.png" alt="Devspirit Softtech colorful symbol, wordmark and tagline" loading="lazy"/></button><figcaption><strong>Devspirit Softtech</strong><span>Original uploaded logo and wordmark</span></figcaption></figure>
          <figure className="wm-logo-item"><button className="wm-logo-art wm-devspirit-symbol" type="button" onClick={()=>open({title:"Devspirit symbol",label:"Brand identity / Landing-page variant",summary:"A standalone full-color mark from the Devspirit landing-page source project.",detail:[{heading:"Web variation",text:"The exact symbol asset included in the landing-page source is presented alongside the uploaded full lockup, not as a replacement for it."}],image:"/work-map-art/devspirit-site-symbol.png",imageAlt:"Devspirit landing-page symbol in blue, purple, pink and orange"})} aria-label="Enlarge Devspirit landing-page symbol"><img src="/work-map-art/devspirit-site-symbol.png" alt="Devspirit landing-page gradient symbol" loading="lazy"/></button><figcaption><strong>Devspirit symbol</strong><span>Landing-page mark variant</span></figcaption></figure>
        </div>
      </section>

      <section className="wm-bio" id="journey-map">
        <div><p className="wm-kicker">THE JOURNEY / 02</p><h2>{text.experience}</h2><p>{text.experienceIntro}</p></div>
        <ol className="wm-roles">{experience.map(job => <li key={job.company}><div><strong>{job.company}</strong><p>{job.role}</p></div><span>{job.period}</span></li>)}</ol>
      </section>
      <footer className="wm-footer" id="contact-map"><div><p className="wm-kicker">THE NEXT PAGE / 03</p><h2>{text.contact}</h2><p>{text.contactText}</p><a href={certification.url} target="_blank" rel="noopener noreferrer" id="certification-map" className="wm-cert">Microsoft Certified · Azure AI Apps and Agents <ArrowUpRight size={14}/></a></div><div className="wm-contact"><a href="mailto:shubhamgagare1997@gmail.com"><Mail size={18}/> {text.contactCta}</a><a href="https://www.linkedin.com/in/shubham-gagare-543a05160/" target="_blank" rel="noopener noreferrer"><Linkedin size={18}/> LinkedIn</a><a href="https://github.com/ShubhamGagare" target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub</a><a href="/Shubham_Gagare_4_Page_Resume.pdf" target="_blank" rel="noopener noreferrer"><Download size={18}/> Detailed resume</a></div></footer>
    </main>
    <Dialog.Root open={selected !== null} onOpenChange={next=>{if(!next){setSelected(null);setExpanded(false);}}}>
      {selected && <Dialog.Portal>
        <Dialog.Overlay className="wm-overlay"/>
        <Dialog.Content className={`wm-dialog ${expanded ? "wm-dialog-expanded" : ""}`} data-tone={mode} onCloseAutoFocus={event=>{event.preventDefault();lastTrigger?.focus();}}>
          <div className="wm-dialog-toolbar"><span>FIELD NOTES / PROJECT DETAIL</span><button type="button" onClick={()=>setExpanded(previous=>!previous)} aria-label={expanded?"Exit expanded view":"Expand to full screen"} aria-pressed={expanded}>{expanded?<Minimize2 size={20}/>:<Maximize2 size={20}/>}</button><Dialog.Close aria-label="Close project"><X size={23}/></Dialog.Close></div>
          <div className="wm-dialog-body">
            <p className="wm-kicker">{selected.label}{selected.status ? ` / ${selected.status}` : ""}</p>
            <Dialog.Title>{selected.title}</Dialog.Title>
            <Dialog.Description>{selected.summary}</Dialog.Description>
            {selected.origin && <div className="wm-dialog-origin"><OriginMark origin={selected.origin}/><span>Work context: <strong>{origins[selected.origin].name}</strong></span></div>}
            {selected.image && <figure className="wm-dialog-image"><img src={selected.image} alt={selected.imageAlt || ""}/></figure>}
            {selected.steps && <ol className="wm-dialog-steps">{selected.steps.map((step,i)=><li key={step}><span>{i+1}</span>{step}</li>)}</ol>}
            <div className="wm-dialog-details">{selected.detail.map((item,i)=><section key={`${item.heading}-${i}`}><h3>{item.heading}</h3><p>{item.text}</p></section>)}</div>
            {!!selected.tags?.length && <ul className="wm-tags">{selected.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>}
            {selected.url && (selected.external ? <a className="wm-primary" href={selected.url} target="_blank" rel="noopener noreferrer">Explore project <ArrowUpRight size={17}/></a> : <Link className="wm-primary" to={selected.url}>{text.caseStudy} <ArrowUpRight size={17}/></Link>)}
          </div>
        </Dialog.Content>
      </Dialog.Portal>}
    </Dialog.Root>
  </div>;
}

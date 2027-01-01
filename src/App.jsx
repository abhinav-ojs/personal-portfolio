import { useEffect, useState } from "react";
import JourneyCanvas from "./three/JourneyCanvas.jsx";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown, ArrowUpRight, Sparkle, Brain, Code, FlowArrow,
  BracketsCurly, GraduationCap, ArrowRight, List, X
} from "@phosphor-icons/react";

const projects = [
  {
    number: "01",
    title: "Applied AI Engineering Academy",
    category: "AI & product",
    status: "In development",
    description: "A browser-based learning platform organising a 90-day Applied AI Engineering roadmap into six phases, progressive lessons, exercises and a maintained glossary.",
    contribution: "Defined the learning structure and phase progression; developed lesson and glossary content; shaped the interface and navigation; and iterated on the site through implementation and review.",
    stack: ["HTML / CSS / JavaScript", "Curriculum architecture", "GitHub Pages"],
    href: "https://abhinav-ojs.github.io/applied-ai-academy/",
    linkLabel: "Explore academy",
    featured: true,
    visual: "academy",
    caseStudySteps: ["Six-phase roadmap", "Lesson structure", "Exercises & checks", "Glossary & progress"],
    evidenceLinks: [
      { label: "Live learning platform", href: "https://abhinav-ojs.github.io/applied-ai-academy/" },
      { label: "Source repository", href: "https://github.com/abhinav-ojs/applied-ai-academy" }
    ],
    caseNotes: {
      context: "The goal is to create a structured path for learning applied AI engineering, rather than a collection of disconnected tutorials.",
      approach: "The roadmap is divided into six phases covering foundations, backend engineering, LLM applications and RAG, evaluation and reliability, deployment and automation, and portfolio preparation. The static site separates curriculum data from presentation, with browser-local progress tracking.",
      boundary: "This is an actively developing educational website, not an AI product. Learning progress is stored in browser localStorage and is not synchronised across devices. The curriculum and site continue to evolve."
    }
  },
  {
    number: "02",
    title: "Applied Python AI Portfolio",
    category: "Engineering",
    status: "Learning portfolio",
    description: "A chronological collection of Python learning projects covering record management, CSV data validation and reporting, and external REST API data collection.",
    contribution: "Implemented the projects and documented their features, execution steps, structure and limitations as part of a progressive learning journey.",
    stack: ["Python 3.10+", "JSON / CSV", "Requests / REST"],
    href: "https://github.com/abhinav-ojs/applied-python-ai-portfolio",
    linkLabel: "View repository",
    featured: true,
    visual: "code",
    caseStudySteps: ["Candidate records → JSON", "CSV load → validation", "Valid / invalid records → reports", "REST API → extraction → JSON"],
    evidenceLinks: [
      { label: "Candidate management system", href: "https://github.com/abhinav-ojs/applied-python-ai-portfolio/tree/main/candidate-management-system" },
      { label: "CSV data processor", href: "https://github.com/abhinav-ojs/applied-python-ai-portfolio/tree/main/CSV-Data-Processor" },
      { label: "External API data collector", href: "https://github.com/abhinav-ojs/applied-python-ai-portfolio/tree/main/External-API-Data-Collector" },
      { label: "Candidate operations · source", href: "https://github.com/abhinav-ojs/applied-python-ai-portfolio/blob/main/candidate-management-system/candidate/operations.py" },
      { label: "CSV validation · source", href: "https://github.com/abhinav-ojs/applied-python-ai-portfolio/blob/main/CSV-Data-Processor/validator.py" },
      { label: "CSV reporting · source", href: "https://github.com/abhinav-ojs/applied-python-ai-portfolio/blob/main/CSV-Data-Processor/reporter.py" },
      { label: "API client · source", href: "https://github.com/abhinav-ojs/applied-python-ai-portfolio/blob/main/External-API-Data-Collector/api_client.py" }
    ],
    caseNotes: {
      context: "I wanted a transparent record of practical engineering work that grows alongside a structured learning journey.",
      approach: "The collection progresses from modular command-line record management with JSON persistence, to a menu-driven CSV validation and reporting workflow, then to HTTP GET requests, response handling, field extraction and JSON output. Each project has a README describing its structure and current limits.",
      boundary: "These are learning-stage command-line applications. They use local files rather than databases, and do not claim production scale, authentication, automated test coverage or deployment. The API collector currently uses a predefined JSONPlaceholder endpoint and user ID."
    }
  },
  {
    number: "03",
    title: "Email-to-Excel Workflow",
    category: "Automation",
    status: "Implemented",
    description: "An implemented Power Automate workflow that transfers information from incoming email into structured Excel Online records.",
    contribution: "Connected the email trigger and structured Excel destination using Power Automate. The workflow was built to reduce manual copying between the two tools.",
    stack: ["Power Automate", "Email", "Excel Online"],
    href: null,
    linkLabel: null,
    featured: false,
    visual: "flow",
    caseStudySteps: ["Incoming email", "Power Automate trigger", "Extract relevant information", "Excel Online table"],
    caseNotes: {
      context: "Operational information arriving through email needed to be transferred into a structured Excel Online record.",
      approach: "The workflow uses incoming email as its source and Excel Online as the structured destination. It connects the trigger and record-writing steps so the information can be captured in a table rather than manually re-entered.",
      boundary: "This was an operational automation. A public demonstration, flow export and measured before/after results are not currently available, so no quantitative efficiency or accuracy claims are made."
    }
  },
  {
    number: "04",
    title: "AI Triage Application",
    category: "AI & product",
    status: "Prototype",
    description: "An exploratory AI-assisted triage application built to investigate how a Python API can support a structured decision workflow.",
    contribution: "Prototype development and exploration of application logic and API structure.",
    stack: ["Python", "FastAPI", "AI application"],
    href: null,
    linkLabel: null,
    featured: false,
    visual: "triage",
    caseNotes: {
      context: "The exploration focused on how an AI-assisted triage workflow could be represented as an application rather than a one-off interaction.",
      approach: "I used Python and FastAPI to prototype an API-backed application and explore how application logic could support a structured decision workflow.",
      boundary: "This is an exploratory prototype, not a validated clinical or production decision-support system."
    }
  },
  {
    number: "05",
    title: "Quantum Computing Research",
    category: "Research",
    status: "Research experience",
    description: "Research and experimentation involving quantum circuits, quantum computing workflows and ground-state energy estimation.",
    contribution: "Work with Qiskit and IBM Quantum, building on an academic foundation in applied physics.",
    stack: ["Qiskit", "IBM Quantum", "Quantum circuits"],
    href: null,
    linkLabel: null,
    featured: false,
    visual: "quantum",
    caseNotes: {
      context: "My applied physics background led to research and experimentation with quantum computing workflows.",
      approach: "The work involved Qiskit and IBM Quantum, including quantum circuits, circuit optimisation and ground-state energy estimation.",
      boundary: "This is research and experimentation experience. No specific performance improvement or published result is claimed here."
    }
  },
  {
    number: "06",
    title: "AI & STEM Evaluation",
    category: "AI operations",
    status: "Professional experience",
    description: "Experience across STEM-focused AI training, evaluation and quality workflows in an AI/LLM practice.",
    contribution: "Analyst responsibilities and additional operational SME experience. Employer-specific confidential material is not reproduced here.",
    stack: ["LLM evaluation", "SFT", "STEM quality"],
    href: null,
    linkLabel: null,
    featured: false,
    visual: "evaluation",
    caseNotes: {
      context: "My professional work has included STEM-focused AI training, evaluation and quality workflows in an AI/LLM practice.",
      approach: "The experience spans analyst responsibilities and additional operational SME work, including supervised fine-tuning workflows and response evaluation.",
      boundary: "Employer-specific datasets, prompts and confidential material are intentionally excluded. The description reflects the nature of the work without reproducing proprietary details."
    }
  }
];

const capabilities = [
  { icon: Brain, index: "01", title: "Applied AI", text: "Working with AI systems through training, evaluation, experimentation and practical application.", detail: "From model-response assessment and SFT workflows to practical AI application design, with a focus on reliability and useful outcomes." },
  { icon: Code, index: "02", title: "Solution engineering", text: "Developing Python applications, integrating APIs and translating requirements into working software.", detail: "Breaking requirements into components, connecting API-backed services and shaping prototypes into understandable application workflows." },
  { icon: FlowArrow, index: "03", title: "Workflow design", text: "Connecting tools and structuring processes to make repetitive or fragmented work more manageable.", detail: "Designing practical flows across email, automation platforms and structured data destinations to reduce manual hand-offs." },
  { icon: Sparkle, index: "04", title: "AI-augmented creation", text: "Using AI as a collaborative layer for research, planning, development, design and quality review.", detail: "Combining human direction with AI-assisted exploration, implementation and review while retaining responsibility for decisions and results." }
];

const experience = [
  { period: "Oct 2024 – Oct 2026", role: "Analyst, AI/LLM", organisation: "Innodata Inc.", note: "Worked across Generative AI data and evaluation workflows, including SFT, RAG-related annotation, dataset QA and model-response assessment. Designed and applied multi-metric rubrics to assess factuality, coherence, contextual grounding and guideline adherence; conducted evaluation audits, analysed recurring quality issues, and authored SOPs, annotation guidelines and evaluation templates. Workflow and calibration improvements were associated with reported gains of 12% in team efficiency and 20% in quality consistency." },
  { period: "Nov 2025 – Oct 2026", role: "Operations SME / Team Lead", organisation: "Innodata Inc. · Concurrent responsibility", note: "Led operational delivery for annotation and evaluation workflows supporting high-scale GenAI programs, coordinating execution across teams. Monitored quality and productivity indicators, identified bottlenecks and drove process improvement; provided SME oversight for evaluation standards, scoring consistency, SFT/RAG annotation quality and SOP implementation." },
  { period: "Mar 2024 – Oct 2024", role: "AI Training Expert – Prompt Optimization & Evaluation", organisation: "E2F Inc.", note: "Designed controlled prompt experiments and calibration workflows to test response stability across prompt variations. Evaluated multilingual model outputs using rubric-based scoring and translated observations into insights supporting prompt-engineering and fine-tuning decisions." },
  { period: "Mar 2023 – Oct 2023", role: "Development Editor (Physics)", organisation: "Arihant Publication", note: "Managed content accuracy validation, structural editing and formatting; coordinated feedback among authors, subject-matter experts and editorial teams. Applied LaTeX formatting and automation practices to streamline revisions; the source resume reports a 30% reduction in revision cycles." },
  { period: "Dec 2021 – Sep 2022", role: "Subject Matter Expert – Physics", organisation: "Trivium Education Services", note: "Conducted conceptual and technical quality assurance of Physics content, checking accuracy, clarity and completeness; mapped recurring errors and developed clarity improvements to strengthen review consistency and reduce rework." }
];

const skillGroups = [
  { title: "Development", items: ["Python", "FastAPI", "REST APIs", "Git", "GitHub", "VS Code"] },
  { title: "AI & machine learning", items: ["LLM evaluation", "SFT", "RAG", "Embeddings", "Keras", "AI data operations"] },
  { title: "Automation", items: ["Power Automate", "n8n", "Excel Online", "Workflow design"] },
  { title: "Research", items: ["Applied Physics", "Qiskit", "IBM Quantum", "Quantum circuits"] }
];


function Reveal({ children, delay = 0, className = "", id, ...props }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      id={id}
      {...props}
      initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(7px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function FlowLink({ label, onClick, step }) { return <div className="flow-link"><span className="flow-link-pulse" /><span className="flow-link-copy"><small>FOLLOW THE CURRENT · {step}</small><b>{label}</b></span><button type="button" onClick={onClick} aria-label={label}><ArrowDown size={19} /></button></div>; }

function OrbitalMark() {
  return (
    <div className="orbital-stage" aria-label="Abstract orbital sculpture representing connected systems">
      <div className="orbital-halo halo-one" />
      <div className="orbital-halo halo-two" />
      <div className="orbital-ring ring-one" />
      <div className="orbital-ring ring-two" />
      <div className="orbital-ring ring-three" />
      <div className="orbital-core">
        <div className="core-shine" />
        <span>A</span>
      </div>
      <div className="orbital-node node-one" />
      <div className="orbital-node node-two" />
      <div className="orbital-node node-three" />
      <div className="orbit-caption caption-top">THINK / BUILD / REFINE</div>
      <div className="orbit-caption caption-bottom">A SYSTEMS-LED MINDSET</div>
      <div className="orbit-coordinate">26° 50′ N<br />80° 56′ E</div>
    </div>
  );
}

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual visual-${type}`} aria-hidden="true">
      <div className="visual-grain" />
      {type === "academy" && <><div className="academy-window"><div className="window-top"><i /><i /><i /></div><div className="window-body"><span className="window-kicker">APPLIED AI / FIELD NOTES</span><b>Build your<br />understanding.</b><div className="window-lines"><i /><i /><i /></div></div></div><div className="visual-orbit" /></>}
      {type === "code" && <><div className="code-panel"><span>01&nbsp; import <em>thinking</em></span><span>02&nbsp; design(system)</span><span>03&nbsp; build(solution)</span><span>04&nbsp; verify(output)</span><span>05&nbsp; iterate()</span></div><div className="code-glass" /></>}
      {type === "flow" && <div className="flow-nodes"><i /><b /><i /><b /><i /></div>}
      {type === "triage" && <div className="triage-shape"><div /><div /><div /></div>}
      {type === "quantum" && <div className="quantum-atom"><i /><i /><i /><b /></div>}
      {type === "evaluation" && <div className="eval-rings"><i /><i /><i /><b>QA</b></div>}
    </div>
  );
}

function GlassButton({ href, children, secondary = false, target = "_self", onClick }) {
  const content = <><span>{children}</span><span className="button-icon"><ArrowUpRight size={17} weight="bold" /></span></>;
  return onClick
    ? <button type="button" className={`glass-button ${secondary ? "button-secondary" : ""}`} onClick={onClick}>{content}</button>
    : <a className={`glass-button ${secondary ? "button-secondary" : ""}`} href={href} target={target} rel={target === "_blank" ? "noreferrer" : undefined}>{content}</a>;
}

export default function App() {
  useEffect(() => { document.getElementById("boot-fallback")?.remove(); }, []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStage, setActiveStage] = useState("intro");
  const [expandedCapability, setExpandedCapability] = useState(null);
  const [activeProject, setActiveProject] = useState("01");
  const [journeyProgress, setJourneyProgress] = useState(0);

  const stageOrder = ["intro", "about", "capabilities", "work", "connect"];
  const stageLabels = { intro: "Introduction", about: "About", capabilities: "Capabilities", work: "Selected work", connect: "Experience & contact" };
  const goToStage = id => { setMenuOpen(false); setActiveStage(id); document.getElementById(`stage-${id}`)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); };
  useEffect(() => {
    const nodes = stageOrder.map(id => document.getElementById('stage-' + id)).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActiveStage(visible.target.id.replace('stage-',''));
    }, { rootMargin: '-24% 0px -48% 0px', threshold: [0.05,0.2,0.45] });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setJourneyProgress(Math.round(Math.min(1, Math.max(0, window.scrollY / maxScroll)) * 100));
      });
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.documentElement);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      observer.disconnect();
    };
  }, []);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = event => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);



  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <button type="button" className="wordmark" onClick={() => goToStage("intro")} aria-label="Abhinav Anand Singh, home">
          <span className="wordmark-symbol">A<span>.</span></span>
          <span className="wordmark-name">ABHINAV<br /><small>ANAND SINGH</small></span>
        </button>
        <nav id="primary-navigation" className={`desktop-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Journey navigation">
          {stageOrder.map(id => <button type="button" key={id} className={activeStage === id ? "is-active" : ""} onClick={() => goToStage(id)} aria-current={activeStage === id ? "step" : undefined}>{stageLabels[id]}</button>)}
          <button type="button" className="nav-contact" onClick={() => goToStage("connect")}>Let's connect <ArrowUpRight size={14} /></button>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="primary-navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={23} /> : <List size={23} />}
        </button>
      </header>
      <main id="main-content" tabIndex="-1" data-active-stage={activeStage}>
      <JourneyCanvas selectedProject={projects.findIndex(project => project.number === activeProject)} />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grain-layer" />
      <div className="spatial-progress" role="progressbar" aria-label="Journey reading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={journeyProgress}><span style={{ transform: `scaleY(${journeyProgress / 100})` }} /></div>
      <div className="journey-stage-status" aria-live="polite" aria-atomic="true"><span>{stageLabels[activeStage]}</span><span>{String(stageOrder.indexOf(activeStage)+1).padStart(2,"0")} / 05</span><span className="journey-percent">{journeyProgress}%</span></div>

      <div className="journey-panel journey-intro" id="stage-intro">
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <Reveal>
            <p className="hero-pretitle">A curious mind. A systems-led approach.</p>
            <h1>Making complex<br />ideas <span className="headline-accent">work.</span></h1>
            <p className="hero-description">I'm Abhinav — an Applied AI &amp; Solutions Engineer with a foundation in Physics and experience across AI operations, technical problem-solving and application development.</p>
            <div className="hero-actions">
              <GlassButton onClick={() => goToStage("about")}>Enter the experience</GlassButton>
              <GlassButton onClick={() => goToStage("connect")} secondary>Discuss a project</GlassButton>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.18} className="hero-art-wrap" onPointerMove={event => { if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) { const rect = event.currentTarget.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width - .5; const y = (event.clientY - rect.top) / rect.height - .5; event.currentTarget.style.setProperty("--pointer-x", String(x)); event.currentTarget.style.setProperty("--pointer-y", String(y)); } }} onPointerLeave={event => { event.currentTarget.style.setProperty("--pointer-x", "0"); event.currentTarget.style.setProperty("--pointer-y", "0"); }}><div className="hero-portrait-scene"><div className="portrait-orbit portrait-orbit-one" /><div className="portrait-orbit portrait-orbit-two" /><div className="portrait-glow" /><div className="portrait-image-shell"><div className="portrait-fallback" aria-hidden="true"><span>A.</span><small>PORTRAIT UNAVAILABLE</small></div><img className="hero-portrait" src={`${import.meta.env.BASE_URL}assets/portrait.webp`} alt="Portrait of Abhinav Anand Singh" fetchPriority="high" onError={event => event.currentTarget.closest(".portrait-image-shell")?.classList.add("portrait-missing")} /></div></div></Reveal>
      </section>
      <FlowLink step="01" label="Discover the person behind the work" onClick={() => goToStage("about")} />
      </div>

      <div className="journey-panel journey-about" id="stage-about">
      <section className="professional-snapshot section-shell" aria-label="Professional snapshot">
        <div className="snapshot-heading"><p>A cross-disciplinary foundation, applied to practical technology work.</p></div>
        <div className="snapshot-items">
          <div><b>Applied AI &amp; LLMs</b><span>Training · Evaluation · Quality workflows</span></div>
          <div><b>Application engineering</b><span>Python · FastAPI · REST APIs</span></div>
          <div><b>Workflow automation</b><span>Power Automate · n8n · Excel Online</span></div>
          <div><b>Scientific foundation</b><span>MSc Applied Physics · Quantum computing</span></div>
        </div>
      </section>

      <section className="direction-band section-shell" aria-label="Current professional direction">
        <div className="direction-heading">
          <span className="section-eyebrow">CURRENT DIRECTION</span>
          <h2>Applied AI <span>&amp;</span><br />solutions engineering.</h2>
        </div>
        <div className="direction-focus">
          <p>Bringing analytical thinking and practical engineering together to design, integrate and improve useful AI-enabled systems.</p>
          <div className="direction-tags" aria-label="Areas of focus">
            <span>AI integration &amp; implementation</span>
            <span>LLM evaluation &amp; reliability</span>
            <span>Python &amp; API-backed applications</span>
            <span>Workflow automation</span>
          </div>
        </div>
      </section>

      <section className="intro-band section-shell" id="about">
        <Reveal>
          <div className="section-eyebrow">THE PERSON BEHIND THE WORK</div>
          <div className="intro-grid">
            <h2>Different disciplines.<br /><span>One way of thinking.</span></h2>
            <div className="intro-copy">
              <p className="large-copy">I like understanding how things work — and finding ways to make them work better.</p>
              <p>My path connects Applied Physics, education, publishing and AI operations. That mix has shaped how I approach new challenges: break a problem down, understand its structure, explore the right tools, and build something useful.</p>
              <p>Today, I'm developing deeper engineering capability across Python, APIs and applied AI while bringing the same analytical mindset to every project.</p>
              <button type="button" className="underlined-link" onClick={() => goToStage("connect")}>Explore my journey <ArrowUpRight size={15} /></button>
            </div>
          </div>
        </Reveal>
      </section>
      <FlowLink step="02" label="Explore how I approach problems" onClick={() => goToStage("capabilities")} />
      </div>

      <div className="journey-panel journey-capabilities" id="stage-capabilities">
      <section className="capability-section section-shell" id="capabilities">
        <Reveal><div className="section-heading-row"><div><div className="section-eyebrow">WHAT I BRING</div><h2>Four connected<br /><span>capabilities.</span></h2></div><p className="section-aside">Not a collection of buzzwords.<br />A practical way to approach work.</p></div></Reveal>
        <div className="capability-grid">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            const expanded = expandedCapability === item.index;
            return <Reveal key={item.index} delay={index * 0.08} className={`capability capability-${index + 1} ${expanded ? "is-expanded" : ""}`}>
              <button type="button" className="capability-trigger" aria-expanded={expanded} onClick={() => setExpandedCapability(expanded ? null : item.index)}>
                <div className="capability-top"><Icon size={25} weight="light" /><span>{expanded ? "CLOSE" : "EXPLORE"} <ArrowUpRight size={13} /></span></div>
                <h3>{item.title}</h3><p>{item.text}</p>
                {expanded && <div className="capability-detail">{item.detail}</div>}
                <span className="capability-line" />
              </button>
            </Reveal>;
          })}
        </div>
      </section>
      <FlowLink step="03" label="See ideas become working systems" onClick={() => goToStage("work")} />
      </div>

      <div className="journey-panel journey-work" id="stage-work">
      <section className="work-section section-shell" id="work">
        <Reveal><div className="section-heading-row work-heading"><div><div className="section-eyebrow">SELECTED WORK &amp; EXPERIENCE</div><h2>Proof lives in<br /><span>the process.</span></h2></div><p className="section-aside">A selection of projects, prototypes<br />and professional work.</p></div></Reveal>
        <p className="work-intro">Explore featured builds alongside professional work, research and experiments. Each entry is labelled by its actual status and scope.</p>
        <nav className="recruiter-shortcuts" aria-label="Recruiter quick links">
          <span>QUICK ACCESS</span>
          <a href="#project-01">Featured builds <ArrowUpRight size={13} /></a>
          <button type="button" onClick={() => goToStage("connect")}>Professional experience <ArrowUpRight size={13} /></button>
          <a href={`${import.meta.env.BASE_URL}assets/Abhinav-Anand-Singh-Resume.pdf`} download="Abhinav-Anand-Singh-Resume.pdf">Download resume <ArrowUpRight size={13} /></a>
        </nav>
        <nav className="project-constellation" aria-label="Choose a project to explore">
          {projects.map(project => <button type="button" key={project.number} className={activeProject === project.number ? "is-active" : ""} onClick={() => setActiveProject(project.number)} aria-pressed={activeProject === project.number} aria-label={`Explore project ${project.number}: ${project.title}`}>
            <span className="constellation-node" /><span className="constellation-name">{project.title}</span><small>{project.status}</small>
          </button>)}
        </nav>
        <div className="project-stepper" aria-label="Project navigation">
          <button type="button" onClick={() => setActiveProject(projects[Math.max(0, projects.findIndex(project => project.number === activeProject) - 1)].number)} disabled={activeProject === projects[0].number}>Previous project</button>
          <span aria-live="polite">PROJECT {projects.findIndex(project => project.number === activeProject) + 1} / {projects.length}</span>
          <button type="button" onClick={() => setActiveProject(projects[Math.min(projects.length - 1, projects.findIndex(project => project.number === activeProject) + 1)].number)} disabled={activeProject === projects[projects.length - 1].number}>Next project</button>
        </div>
        <div className="project-grid project-grid-single">
          {projects.filter(project => project.number === activeProject).map(project => <Reveal key={project.number} id={`project-${project.number}`} className={project.featured ? "project-card project-featured" : "project-card"}>
            <div className="project-media"><ProjectVisual type={project.visual} /></div>
            <div className="project-info">
              <div className="project-meta"><span>{project.category}</span><span className="project-status">{project.status}</span></div>
              <h3>{project.title}</h3><p>{project.description}</p>
              {project.visual === "academy" && <div className="academy-live-preview">
                <div className="academy-preview-heading"><span>LIVE PROJECT / INTERACTIVE PREVIEW</span><a href="https://abhinav-ojs.github.io/applied-ai-academy/" target="_blank" rel="noreferrer">Open full site <ArrowUpRight size={13} /></a></div>
                <div className="academy-preview-frame">
                  <iframe
                    src="https://abhinav-ojs.github.io/applied-ai-academy/"
                    title="Live Applied AI Engineering Academy"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="clipboard-read; clipboard-write"
                  />
                </div>
                <p className="academy-preview-note">This is the live Academy website, embedded directly from its GitHub Pages deployment. Its learning progress remains local to the browser.</p>
              </div>}
              <div className="project-contribution"><span>MY CONTRIBUTION</span>{project.contribution}</div>
              <details className="project-case-notes">
                <summary>Project context &amp; decisions <ArrowUpRight size={14} /></summary>
                <div className="case-note-grid">
                  <div><span>PROBLEM / CONTEXT</span><p>{project.caseNotes.context}</p></div>
                  <div><span>MY APPROACH</span><p>{project.caseNotes.approach}</p></div>
                  <div><span>TOOLS &amp; CONTRIBUTION</span><p>{project.stack.join(" · ")}. {project.contribution}</p></div>
                  <div><span>STATUS &amp; LIMITATIONS</span><p>{project.caseNotes.boundary}</p></div>
                </div>
                {project.caseStudySteps && <div className="case-study-flow" aria-label="Simplified project workflow">
                  <span className="case-flow-label">{project.visual === "code" ? "PROJECT SEQUENCE · THREE LEARNING BUILDS" : "SOLUTION FLOW · SIMPLIFIED"}</span>
                  <ol>{project.caseStudySteps.map((step, stepIndex) => <li key={step}><b>{step}</b></li>)}</ol>
                  <p>Conceptual summary of the described implementation, not a live system diagram.</p>
                </div>}
              </details>
              <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              {project.href && <a className="project-link" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel} <ArrowUpRight size={16} /></a>}
              {project.evidenceLinks && <div className="project-evidence"><span>PROJECT EVIDENCE</span><div>{project.evidenceLinks.map(item => <a key={item.href} href={item.href} target="_blank" rel="noreferrer">{item.label}<ArrowUpRight size={13} /></a>)}</div></div>}
            </div>
          </Reveal>)}
        </div>
        <div className="project-explore-hint"><span>SELECT A NODE TO EXPLORE ANOTHER PROJECT</span><span>{projects.findIndex(project => project.number === activeProject)+1} / {projects.length}</span></div>
      </section>

      <section className="ai-section section-shell" id="ai-practice">
        <Reveal><div className="ai-heading"><div><div className="section-eyebrow">AI AS A CREATIVE &amp; ENGINEERING PARTNER</div><h2>Beyond prompts.<br /><span>Building with AI.</span></h2></div><p>I use AI tools to extend how I research, plan, build and review — while staying accountable for decisions and outcomes.</p></div></Reveal>
        <div className="ai-feature">
          <div className="ai-feature-visual"><div className="ai-sphere"><div className="sphere-inner">AI<span>×</span>YOU</div><i /><i /><i /></div><div className="sphere-label label-a">DIRECT</div><div className="sphere-label label-b">EVALUATE</div><div className="sphere-label label-c">ITERATE</div></div>
          <div className="ai-feature-copy">
            
            <h3>Applied AI<br />Engineering Academy</h3>
            <p>A growing learning platform shaped through AI-assisted planning, content architecture, website development, design critique and iterative quality review.</p>
            <p className="muted-copy">The work is collaborative: AI accelerates exploration and implementation, while I guide direction, review outputs and make the final decisions.</p>
            <GlassButton href="https://abhinav-ojs.github.io/applied-ai-academy/" target="_blank">Visit the academy</GlassButton>
          </div>
        </div>
        <div className="workflow-strip">
          {["Frame the problem","Explore with AI","Make decisions","Build & review","Refine the result"].map((step,i) => <div className="workflow-step" key={step}><b>{step}</b>{i < 4 && <ArrowRight size={15} />}</div>)}
        </div>
      </section>
      <FlowLink step="04" label="Follow the path behind the work" onClick={() => goToStage("connect")} />
      </div>

      <div className="journey-panel journey-connect" id="stage-connect">
      <section className="experience-section section-shell" id="experience">
        <Reveal><div className="section-heading-row"><div><div className="section-eyebrow">EXPERIENCE &amp; FOUNDATIONS</div><h2>A path shaped<br /><span>by curiosity.</span></h2></div><div className="experience-heading-actions"><p className="section-aside">A cross-disciplinary foundation,<br />still evolving through practice.</p><a className="resume-download" href={`${import.meta.env.BASE_URL}assets/Abhinav-Anand-Singh-Resume.pdf`} download="Abhinav-Anand-Singh-Resume.pdf">Download resume <ArrowUpRight size={16} weight="bold" /></a></div></div></Reveal>
        <div className="experience-layout">
          <div className="timeline">
            {experience.map((item,i) => <Reveal key={`${item.organisation}-${item.role}-${item.period}`} delay={i*.06}><div className={`timeline-item${item.organisation.includes("Concurrent responsibility") ? " timeline-item-concurrent" : ""}`}><div className="timeline-content"><div className="timeline-meta"><span className="timeline-period">{item.period}</span>{item.organisation.includes("Concurrent responsibility") && <span className="timeline-context">Concurrent leadership responsibility</span>}</div><h3>{item.role}</h3><b>{item.organisation.replace(" · Concurrent responsibility","")}</b><p>{item.note}</p></div></div></Reveal>)}
          </div>
          <div className="expertise-panel">
            <div className="expertise-top"><span>TECHNICAL TOOLKIT</span><BracketsCurly size={22} weight="light" /></div>
            {skillGroups.map(group => <div className="skill-group" key={group.title}><h4>{group.title}</h4><div className="skill-tags">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}
            <div className="education-note"><GraduationCap size={23} weight="light" /><div><b>MSc · Applied Physics</b><span>Academic foundation in scientific and mathematical reasoning.</span></div></div>
            <div className="academic-milestones">
              <span className="milestones-label">ACADEMIC MILESTONES</span>
              <div className="milestone-list">
                <div><b>CSIR NET-JRF</b><span>2021</span></div>
                <div><b>GATE</b><span>2020</span></div>
                <div><b>IIT JAM</b></div>
                <div><b>National Mathematics Olympiad</b></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="principles-section section-shell">
        <Reveal><div className="principles-inner"><div className="section-eyebrow">A NOTE ON HOW I WORK</div><h2>Useful over impressive.<br /><span>Clarity over complexity.</span></h2><p>I value solutions that can be understood, tested and improved. I am open about what is proven, what is experimental and what I am still learning. That is how I want my work to be judged.</p><div className="principle-signature"><span className="signature-mark">A.</span><span>Abhinav Anand Singh<br /><small>APPLIED AI &amp; SOLUTIONS ENGINEER</small></span></div></div></Reveal>
      </section>

      <footer className="contact-section section-shell" id="contact">
        <Reveal><div className="section-eyebrow">START A CONVERSATION</div><div className="contact-layout"><div><h2>Have something<br />worth <span>solving?</span></h2><p>I'm open to conversations about applied AI, engineering opportunities, thoughtful collaborations and practical technology projects.</p></div><div className="contact-actions"><div className="contact-route"><b>Employment &amp; professional opportunities</b><p>Open to conversations about Applied AI, solutions engineering and technical roles.</p></div><div className="contact-route"><b>Projects &amp; practical problem-solving</b><p>For early discussions around AI applications, workflow automation and technical prototypes.</p></div><div className="contact-link-row">
              <GlassButton href="https://www.linkedin.com/in/abhinav-singh-4a997a224/" target="_blank">Connect on LinkedIn</GlassButton>
              <GlassButton href="https://github.com/abhinav-ojs" target="_blank" secondary>View projects on GitHub</GlassButton>
            </div>
            <span className="contact-note">Connect for professional opportunities, applied AI discussions and project collaborations.</span></div></div></Reveal>
        <div className="footer-bottom"><button type="button" className="footer-wordmark" onClick={() => goToStage("intro")}>ABHINAV<span>.</span></button><span>BUILT WITH CURIOSITY · REFINED WITH INTENTION</span><button type="button" onClick={() => goToStage("intro")}>BACK TO INTRO ↑</button><span>© {new Date().getFullYear()} ABHINAV ANAND SINGH</span></div>
      </footer>
      </div>
      <div className="journey-controls" aria-label="Journey controls">
        <button type="button" className="journey-back" disabled={activeStage === "intro"} onClick={() => goToStage(stageOrder[Math.max(0, stageOrder.indexOf(activeStage)-1)])}><ArrowRight size={16} /> Back</button>
        <div className="journey-dots">{stageOrder.map(id => <button type="button" key={id} className={activeStage === id ? "is-active" : ""} onClick={() => goToStage(id)} aria-label={`Go to ${stageLabels[id]}`} aria-current={activeStage === id ? "step" : undefined}><span /></button>)}</div>
        <button type="button" className="journey-next" disabled={activeStage === "connect"} onClick={() => goToStage(stageOrder[Math.min(stageOrder.length-1, stageOrder.indexOf(activeStage)+1)])}>Keep exploring <ArrowRight size={16} /></button>
      </div>
      </main>
    </>
  );
}
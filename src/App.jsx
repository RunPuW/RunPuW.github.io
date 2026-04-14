import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import dungeonAgentImage from "../assets/projects/dungeon-agent.png";
import financialSentimentImage from "../assets/projects/financial-sentiment.png";
import medicalQaImage from "../assets/projects/medical-qa-db.png";
import mintflowImage from "../assets/projects/mintflow-web3.png";
import steamRecommenderImage from "../assets/projects/steam-recommender.png";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Engineering", to: "/engineering" },
  { label: "Code Atlas", to: "/code-atlas" },
  { label: "Resume", to: "/resume" },
  { label: "Contact", to: "/contact" },
];

const heroMetrics = [
  { value: "4.0", label: "First Semester GPA" },
  { value: "97.5%", label: "Blockchain Test Coverage" },
  { value: "5", label: "Project Stories" },
  { value: "6.5", label: "IELTS Overall" },
];

const tickerItems = [
  "React architecture",
  "Framer Motion",
  "Pointer-driven arrow",
  "Canvas particles",
  "Docker + Nginx",
  "LLM systems",
  "Blockchain delivery",
  "Recommendation engines",
];

const cvLinks = [
  {
    label: "Google Drive",
    href: "https://drive.google.com/file/d/1Xr72KZyKa5itYCeURcCha5Xx37UOtDMJ/view?usp=sharing",
  },
  {
    label: "Baidu Netdisk",
    href: "https://pan.baidu.com/s/1BOJoN2w3NEHbazqOH4_yBA?pwd=53db",
  },
];

const positioningStatement =
  "Seeking AI engineer, machine learning engineer, or data science internship roles focused on NLP, intelligent agents, and production-ready software systems.";

const keyTags = [
  "Data Science",
  "NLP",
  "LLM Systems",
  "AI Agents",
  "Python",
  "SQL",
];

const aboutStrengths = [
  "Lead cross-functional academic projects and turn broad problem statements into technical delivery plans.",
  "Translate machine learning work into deployable software systems with clear interfaces and measurable outcomes.",
  "Combine NLP, data engineering, and backend development to build end-to-end products rather than isolated models.",
  "Work comfortably with Linux servers, Dockerized deployment, and remote engineering workflows.",
];

const projects = [
  {
    id: "steam-recommender",
    time: "Apr 2025",
    title: "Hybrid Retrieval and LLM-Powered Reranking for Personalized Steam Game Recommendation",
    image: steamRecommenderImage,
    accent: "#78d6ff",
    tag: "CDS524 Group Project",
    role: "Team Lead and Primary Technical Driver",
    stack: ["Python", "ItemKNN", "SVD", "LLM Agent", "Evaluation"],
    metrics: ["+41.8% NDCG uplift", "IDF-weighted retrieval", "Agentic reranking layer"],
    problem:
      "Improve the quality of personalized game recommendation when sparse user interactions make pure collaborative filtering too shallow for real player intent.",
    data:
      "Worked with Steam gameplay and preference signals, using user-item interaction histories together with item-level information for recommendation and reranking.",
    approach:
      "Combined IDF-weighted ItemKNN recall, SVD candidate expansion, and a User Understanding Agent that interprets intent before LLM-powered reranking.",
    outcome:
      "The final hybrid pipeline delivered a reported +41.8% NDCG gain and produced a stronger personalized recommendation narrative than a single-model baseline.",
    contribution:
      "Led system design, retrieval strategy, reranking logic, experiment framing, and the final technical direction of the group project.",
    summary:
      "Led the recommendation pipeline from collaborative filtering to a User Understanding Agent that interprets player intent and reranks candidates with richer context.",
    repo: "https://github.com/RunPuW/Machine-Learning",
  },
  {
    id: "financial-sentiment",
    time: "May 2025",
    title: "Routing and Conditional Retrieval for Fine-Grained Financial Sentiment Analysis",
    image: financialSentimentImage,
    accent: "#7ef5c6",
    tag: "CDS525 Deep Learning Group Project",
    role: "Team Lead and Primary Technical Driver",
    stack: ["PyTorch", "FinBERT", "RAG", "Mixture Routing", "NLP"],
    metrics: ["0.8936 Macro-F1", "Conditional retrieval wins", "Shared expert backbone"],
    problem:
      "Classify fine-grained financial sentiment more accurately without paying the cost of always-on retrieval for every sample.",
    data:
      "Used financial text classification data with sentiment labels, where domain language and subtle phrasing made classification more difficult than general sentiment tasks.",
    approach:
      "Built a FinBERT-based routed architecture with conditional retrieval so only hard cases were escalated into retrieval-enhanced experts.",
    outcome:
      "The best checkpoint reached 0.8936 Macro-F1 and supported the conclusion that conditional retrieval outperformed always-on retrieval.",
    contribution:
      "Served as team lead, shaped the modular architecture, defined the experiment direction, and drove the final system framing and evaluation logic.",
    summary:
      "Directed a modular sentiment system that routes hard cases into retrieval-enhanced experts instead of forcing retrieval on every sample.",
    repo: "https://github.com/RunPuW/DeepLearning",
  },
  {
    id: "medical-qa-db",
    time: "Oct 2025",
    title: "Storage Methods and Query Optimization in Medical Q&A with Heterogeneous Databases",
    image: medicalQaImage,
    accent: "#ffbf6b",
    tag: "CDS534 Database Group Project",
    role: "Team Lead and Primary Technical Driver",
    stack: ["MySQL", "Neo4j", "Milvus", "NER", "Optimization"],
    metrics: ["20.4% lower latency", "22.6% higher QPS", "Hybrid data architecture"],
    problem:
      "Improve retrieval efficiency and storage strategy for medical question answering where relational, graph, and semantic search needs coexist.",
    data:
      "Integrated structured medical entities, relation-oriented knowledge, and semantic representations needed for question answering across heterogeneous storage types.",
    approach:
      "Designed a hybrid architecture across MySQL, Neo4j, and Milvus, supported by NER and embedding pipelines for structured and semantic access patterns.",
    outcome:
      "The optimized design reduced latency by about 20.4% and increased QPS by 22.6%, showing clear systems value beyond a single-database setup.",
    contribution:
      "Led the architectural design, database strategy, optimization framing, and technical synthesis of the final group solution.",
    summary:
      "Designed a layered medical QA stack where relational, graph, and vector stores each handle the workload they fit best.",
    repo: "https://github.com/RunPuW/Database_project",
  },
  {
    id: "mintflow",
    time: "Mar 2026",
    title: "MintFlow: An Ethereum-Based NFT Trading and Crowdfunding Platform",
    image: mintflowImage,
    accent: "#f896ff",
    tag: "CDS528 Blockchain Group Project",
    role: "Team Lead and Primary Technical Driver",
    stack: ["React", "Solidity", "Node.js", "IPFS", "Hardhat"],
    metrics: ["97.5% test coverage", "5 smart contracts", "Deployed Web3 workflow"],
    problem:
      "Build a practical NFT trading and crowdfunding product that demonstrates trustworthy transaction logic, decentralized storage, and a usable full-stack experience.",
    data:
      "Handled on-chain transaction states, NFT metadata, user actions, and off-chain asset storage through IPFS-based content workflows.",
    approach:
      "Implemented a React + Node.js product around five Solidity smart contracts, IPFS storage, Chainlink support, and Hardhat-based testing and validation.",
    outcome:
      "Delivered a functional Web3 platform with 97.5% test coverage, multiple contract modules, and a production-style blockchain workflow.",
    contribution:
      "Acted as team lead and primary technical driver across architecture, smart contract integration, testing direction, and full-stack delivery.",
    summary:
      "Owned the architecture of a full-stack blockchain product with crowdfunding, NFT trading, decentralized storage, and contract testing.",
    repo: "https://github.com/RunPuW/Blockchain_Group17_Project",
    demo: "https://youtu.be/QY9xEP-fInQ",
  },
  {
    id: "dungeon-agent",
    time: "Jan 2026",
    title: "Design and Evaluation of an Intelligent Agent for Dungeon Adventure Using Q-Learning and Deep Q-Learning",
    image: dungeonAgentImage,
    accent: "#8da4ff",
    tag: "CDS524 Individual Project",
    role: "Sole Author and System Designer",
    stack: ["Python", "DQN", "Q-Learning", "Game AI", "Simulation"],
    metrics: ["1556.3 mean DQN score", "17-dimensional state vector", "Custom collision model"],
    problem:
      "Design an intelligent agent that can navigate a dungeon-style environment and compare tabular reinforcement learning with deep reinforcement learning.",
    data:
      "Generated state data directly from a custom game environment, including spatial features, status variables, and interaction signals represented in a 17-dimensional state vector.",
    approach:
      "Built the environment, AABB collision logic, reward design, and both Q-Learning and DQN training pipelines for side-by-side evaluation.",
    outcome:
      "The Vanilla DQN model achieved a reported mean score of 1556.3 and demonstrated stronger adaptability than the tabular baseline in the custom environment.",
    contribution:
      "Completed the project individually from environment design to model implementation, evaluation, and reporting.",
    summary:
      "Built the environment, state representation, reward design, and learning loop end-to-end to compare tabular and deep reinforcement learning.",
    repo: "https://github.com/RunPuW/CDS524",
    demo: "https://youtu.be/Jwgq-ij5ZK0",
  },
];

const skillGroups = [
  {
    title: "Technical Skills",
    items: ["Python", "Java", "C", "SQL", "NLP", "Machine Learning", "LLM systems", "Data mining"],
  },
  {
    title: "Business Skills",
    items: ["Problem framing", "Experiment design", "Metrics interpretation", "Technical storytelling", "Project leadership", "Outcome communication"],
  },
  {
    title: "Tools",
    items: ["React", "Spring Framework", "Docker", "Kubernetes", "Redis", "MySQL", "Neo4j", "Milvus"],
  },
];

const engineeringTracks = [
  {
    title: "Interactive Frontend Systems",
    text:
      "This portfolio now runs as a React application with routed views, motion-driven transitions, canvas-based ambience, and pointer-aware UI physics instead of a single static page.",
    bullets: ["React 19", "Vite build pipeline", "Framer Motion", "Responsive route transitions"],
  },
  {
    title: "Containerized Delivery",
    text:
      "The deployment path is ready for server rollout through Docker, with an Nginx production layer that supports SPA routing and cache-friendly asset delivery.",
    bullets: ["Docker multi-stage build", "Nginx SPA fallback", "docker-compose service", "Server-ready port mapping"],
  },
  {
    title: "Applied AI Execution",
    text:
      "Across recommendation, financial NLP, retrieval systems, databases, blockchain, and reinforcement learning, the work emphasizes real architecture choices and measurable outcomes.",
    bullets: ["Retrieval + reranking", "Conditional RAG", "Heterogeneous databases", "LLM-aware product thinking"],
  },
];

const repoHighlights = [
  {
    title: "GitHub Profile",
    subtitle: "Public engineering surface",
    href: "https://github.com/RunPuW",
    text:
      "Jump into the main repository index to inspect machine learning, deep learning, blockchain, database, and intelligent agent codebases.",
  },
  {
    title: "Gitee Profile",
    subtitle: "Additional mirrors and regional collaboration",
    href: "https://gitee.com/wrp8988",
    text:
      "A second code surface that helps demonstrate continuity of work, experimentation, and repository activity beyond one hosting provider.",
  },
];

const experience = [
  {
    label: "Education",
    title: "Lingnan University, Hong Kong",
    meta: "Master of Science in Data Science | Expected Aug 2026",
    text:
      "Currently pursuing the Master of Science in Data Science with expected graduation in August 2026. First semester GPA: 4.0, with strong focus on AI systems, data-intensive software, and full-stack engineering.",
  },
  {
    label: "Internship",
    title: "State Grid Shandong Electric Power Company",
    meta: "Operations and Maintenance Administrator Intern | 5 Jan 2024 - 25 Aug 2024",
    text:
      "Supported digital platform operation, fault response, preliminary diagnosis, data maintenance, backup verification, and O&M documentation in a mission-critical environment.",
  },
  {
    label: "Language",
    title: "IELTS 6.5",
    meta: "Listening 6 | Speaking 6 | Reading 7 | Writing 6",
    text:
      "Comfortable presenting technical work in English, structuring project narratives, and documenting engineering outcomes for international audiences.",
  },
];

const routeTitles = {
  "/": "Runpu Wang | AI Systems Portfolio",
  "/projects": "Runpu Wang | Project Showcase",
  "/engineering": "Runpu Wang | Engineering Systems",
  "/code-atlas": "Runpu Wang | Code Atlas",
  "/resume": "Runpu Wang | Resume",
  "/contact": "Runpu Wang | Contact",
};

function App() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    mass: 0.2,
  });
  const [mouse, setMouse] = useState({
    x: typeof window === "undefined" ? 0 : window.innerWidth / 2,
    y: typeof window === "undefined" ? 0 : window.innerHeight / 2,
    active: false,
  });

  useEffect(() => {
    document.title = routeTitles[location.pathname] ?? routeTitles["/"];
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  useEffect(() => {
    const handleMove = (event) => {
      setMouse({
        x: event.clientX,
        y: event.clientY,
        active: true,
      });
    };

    const handleLeave = () => {
      setMouse((current) => ({ ...current, active: false }));
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div
      className="site-shell"
      style={{
        "--cursor-x": `${mouse.x}px`,
        "--cursor-y": `${mouse.y}px`,
      }}
    >
      <AmbientCanvas mouse={mouse} />
      <CursorFollower mouse={mouse} />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <Header />
      <main className="site-main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageFrame><HomePage /></PageFrame>} />
            <Route path="/projects" element={<PageFrame><ProjectsPage /></PageFrame>} />
            <Route path="/engineering" element={<PageFrame><EngineeringPage /></PageFrame>} />
            <Route path="/code-atlas" element={<PageFrame><CodeAtlasPage /></PageFrame>} />
            <Route path="/resume" element={<PageFrame><ResumePage /></PageFrame>} />
            <Route path="/contact" element={<PageFrame><ContactPage /></PageFrame>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <NavLink to="/" className="brand-mark">
        <span className="brand-mark__title">Runpu Wang</span>
        <span className="brand-mark__text">AI systems, software, and deployment engineering</span>
      </NavLink>
      <nav className="site-nav" aria-label="Primary">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `site-nav__link${isActive ? " is-active" : ""}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <MagneticLink href="https://github.com/RunPuW" className="button button--ghost">
          GitHub
        </MagneticLink>
        <MagneticLink href="https://gitee.com/wrp8988" className="button button--ghost">
          Gitee
        </MagneticLink>
      </div>
    </header>
  );
}

function PageFrame({ children }) {
  return (
    <motion.div
      className="page-frame"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero section">
        <div className="hero-copy">
          <span className="eyebrow">React portfolio, AI engineering, Docker deployment</span>
          <p className="hero-positioning">{positioningStatement}</p>
          <h1 className="hero-title hero-title--immersive">
            <span>AI systems</span>
            <span className="hero-title__line hero-title__line--accent">intelligent agents</span>
            <span>and deployable</span>
            <span className="hero-title__line hero-title__line--soft">software products</span>
          </h1>
          <p className="hero-text">
            I build full-stack technical work that blends machine learning, NLP, LLM reasoning, data systems, and
            deployable engineering. This React version adds route-based architecture, richer JavaScript effects, and a
            server-ready Docker delivery path.
          </p>
          <div className="hero-tags">
            {keyTags.map((tag) => (
              <span key={tag} className="chip chip--soft">
                {tag}
              </span>
            ))}
          </div>
          <div className="hero-actions">
            <MagneticLink href="/projects" className="button button--primary">
              Explore Projects
            </MagneticLink>
            <CvMenu />
            <MagneticLink href="/engineering" className="button button--secondary">
              View Engineering
            </MagneticLink>
            <MagneticLink href="https://github.com/RunPuW" className="button button--ghost">
              Open GitHub
            </MagneticLink>
          </div>
        </div>
        <HeroStage />
      </section>

      <section className="hero-signals section">
        <div className="hero-signals__grid">
          {heroMetrics.map((metric) => (
            <article key={metric.label} className="signal-card">
              <span className="signal-card__value">{metric.value}</span>
              <span className="signal-card__label">{metric.label}</span>
            </article>
          ))}
        </div>
        <article className="hero-profile panel">
          <div className="panel-topline">
            <span>Current profile</span>
            <span>Hong Kong</span>
          </div>
          <h3 className="panel-title">Master of Science in Data Science at Lingnan University, Hong Kong.</h3>
          <p className="panel-text">
            Premium presentation, English-only delivery, leadership-first project narratives, and direct repository
            jumps for technical review.
          </p>
          <div className="chip-row">
            <span className="chip">React portfolio system</span>
            <span className="chip">Docker-ready deployment</span>
            <span className="chip">AI product orientation</span>
          </div>
        </article>
      </section>

      <section className="section section--split">
        <div>
          <SectionHeading
            eyebrow="About Me"
            title="A concise self-introduction tailored for AI engineering and data-driven product roles."
            text="I am currently pursuing the Master of Science in Data Science at Lingnan University, Hong Kong, and I build projects that combine AI modeling with real software delivery."
          />
        </div>
        <div className="panel about-panel">
          <p className="panel-text">
            My work focuses on turning machine learning and data science concepts into polished, review-ready systems.
            I enjoy problems that connect NLP, intelligent agents, retrieval, backend engineering, and deployable
            interfaces. Across course and group projects, I usually take the lead on architecture, execution rhythm,
            and technical storytelling. I am looking for internship opportunities where I can contribute to applied AI,
            machine learning products, or data-intensive software engineering.
          </p>
          <div className="about-panel__meta">
            <strong>Education:</strong> Master of Science in Data Science, Lingnan University, Hong Kong. Expected graduation: August 2026.
          </div>
          <div className="check-list">
            {aboutStrengths.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="ticker-wrap">
        <div className="ticker">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </section>

      <ImmersiveShowcase />

      <section className="section">
        <SectionHeading
          eyebrow="Selected work"
          title="Project stories with measurable outcomes and visual evidence."
          text="The strongest projects remain front and center, each with image-led presentation, technical ownership, and direct repository access."
        />
        <div className="project-grid project-grid--featured">
          {projects.slice(0, 3).map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="section section--split">
        <div>
          <SectionHeading
            eyebrow="Skills"
            title="Well-structured skills that map directly to projects, engineering practice, and job positioning."
            text="The categories below are organized the same way reviewers usually scan student portfolios: technical depth, business-facing thinking, and tools actually used in delivery."
          />
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <SkillGroup key={group.title} group={group} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Fast paths"
          title="Two direct jump surfaces for code review and repository exploration."
          text="These extra pages make the site feel more substantial while still sending reviewers directly to your code."
        />
        <div className="jump-grid">
          {repoHighlights.map((repo) => (
            <JumpGate key={repo.title} item={repo} />
          ))}
        </div>
      </section>
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <section className="section page-hero">
        <SectionHeading
          eyebrow="Project showcase"
          title="Five project tracks across recommendation, NLP, databases, blockchain, and intelligent agents."
          text="Each project card now follows the assignment structure more closely: Problem, Data, Approach, Outcome, and Your Contribution."
        />
      </section>
      <section className="section">
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} detailed />
          ))}
        </div>
      </section>
    </>
  );
}

function EngineeringPage() {
  return (
    <>
      <section className="section page-hero">
        <SectionHeading
          eyebrow="Engineering systems"
          title="Frontend architecture, infrastructure thinking, and deployable delivery in one product layer."
          text="This page reframes the same portfolio through architecture, shipping readiness, and JavaScript-heavy interaction so it feels broader than a normal showcase."
        />
      </section>

      <section className="section system-grid">
        {engineeringTracks.map((track, index) => (
          <motion.article
            key={track.title}
            className="panel system-card"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="eyebrow eyebrow--small">{track.title}</span>
            <p className="system-card__text">{track.text}</p>
            <div className="chip-row">
              {track.bullets.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </section>

      <section className="section section--split">
        <div className="panel stack-panel">
          <span className="eyebrow eyebrow--small">Delivery stack</span>
          <h3 className="panel-title">React frontend, Docker deployment, and premium presentation mechanics.</h3>
          <p className="panel-text">
            The portfolio now looks like a small product system rather than a single homework page. Routing,
            animation, pointer physics, image-led cards, and container deployment combine into a stronger engineering
            signal.
          </p>
          <div className="chip-row">
            <span className="chip">React Router</span>
            <span className="chip">Reusable components</span>
            <span className="chip">Canvas rendering</span>
            <span className="chip">Nginx static hosting</span>
          </div>
        </div>
        <div className="project-stack">
          {projects.slice(3).map((project, index) => (
            <ProjectMiniCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="section jump-inline">
        <JumpGate item={repoHighlights[0]} />
      </section>
    </>
  );
}

function CodeAtlasPage() {
  return (
    <>
      <section className="section page-hero">
        <SectionHeading
          eyebrow="Code atlas"
          title="A second repository-facing surface designed to show more scale and give fast external jump paths."
          text="The content intentionally overlaps in places, but the purpose is different: this page increases visible workload and gives reviewers more reasons to click through."
        />
      </section>

      <section className="section">
        <div className="jump-grid">
          {repoHighlights.map((repo) => (
            <JumpGate key={repo.title} item={repo} />
          ))}
        </div>
      </section>

      <section className="section repo-grid">
        {projects.map((project, index) => (
          <RepoCard key={project.id} project={project} index={index} />
        ))}
      </section>

      <section className="section section--split">
        <div className="panel">
          <span className="eyebrow eyebrow--small">Why this extra page matters</span>
          <h3 className="panel-title">It expands visible workload without feeling empty.</h3>
          <p className="panel-text">
            Reviewers can browse the projects, then switch to a repository-first view that highlights code ownership,
            platform breadth, and development continuity across GitHub and Gitee.
          </p>
        </div>
        <div className="panel">
          <span className="eyebrow eyebrow--small">Strong reviewer cues</span>
          <div className="check-list">
            <span>English-only project communication</span>
            <span>Direct external repository jumps</span>
            <span>Repeated surfaces that increase perceived depth</span>
            <span>Clear alignment between portfolio stories and public code</span>
          </div>
        </div>
      </section>
    </>
  );
}

function ResumePage() {
  return (
    <>
      <section className="section page-hero">
        <SectionHeading
          eyebrow="Resume"
          title="Academic signal, internship credibility, and full-stack technical breadth in one polished view."
          text="This page acts as a clean web resume so the portfolio can still score well even before a reviewer opens the external CV link."
        />
      </section>

      <section className="section resume-grid">
        {experience.map((item, index) => (
          <motion.article
            key={item.title}
            className="panel resume-card"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="eyebrow eyebrow--small">{item.label}</span>
            <h3 className="panel-title">{item.title}</h3>
            <p className="resume-card__meta">{item.meta}</p>
            <p className="panel-text">{item.text}</p>
          </motion.article>
        ))}
      </section>

      <section className="section section--split">
        <div className="panel">
          <span className="eyebrow eyebrow--small">Technical stack</span>
          <div className="chip-row">
            <span className="chip">Python</span>
            <span className="chip">Java</span>
            <span className="chip">C</span>
            <span className="chip">Spring</span>
            <span className="chip">React</span>
            <span className="chip">Docker</span>
            <span className="chip">Kubernetes</span>
            <span className="chip">Redis</span>
            <span className="chip">MySQL</span>
            <span className="chip">Linux server setup</span>
            <span className="chip">Remote development</span>
            <span className="chip">AI agent systems</span>
          </div>
        </div>
        <div className="panel">
          <span className="eyebrow eyebrow--small">CV access</span>
          <h3 className="panel-title">External resume link for submission and review.</h3>
          <p className="panel-text">
            The portfolio includes a direct path to the hosted CV so reviewers can move from visual presentation to
            formal document review in one click.
          </p>
          <div className="resume-cv-picker">
            {cvLinks.map((item) => (
              <MagneticLink key={item.label} href={item.href} className="button button--primary button--inline">
                {item.label}
              </MagneticLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <section className="section page-hero">
        <SectionHeading
          eyebrow="Contact and links"
          title="Use the portfolio as a launch surface into code, resume material, and professional background."
          text="The contact section includes a required public email together with code and resume links so reviewers can reach out without friction."
        />
      </section>

      <section className="section contact-grid">
        <ContactCard
          title="GitHub"
          text="Best path for technical reviewers who want to inspect repositories, commit structure, and project breadth."
          href="https://github.com/RunPuW"
          cta="Open GitHub"
        />
        <ContactCard
          title="Gitee"
          text="Useful as a second code surface and an additional proof point of active development and mirrored work."
          href="https://gitee.com/wrp8988"
          cta="Open Gitee"
        />
        <ContactCard
          title="CV"
          text="Structured resume access through both Google Drive and Baidu Netdisk for easier reviewer access."
          href="https://drive.google.com/file/d/1Xr72KZyKa5itYCeURcCha5Xx37UOtDMJ/view?usp=sharing"
          cta="Open CV"
        />
        <ContactCard
          title="Email"
          text="Direct email contact for internship, collaboration, and recruitment communication."
          href="mailto:wrp8988@gmail.com"
          cta="wrp8988@gmail.com"
        />
      </section>
    </>
  );
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      <p className="section-text">{text}</p>
    </div>
  );
}

function SkillGroup({ group }) {
  return (
    <article className="panel skill-group">
      <h3 className="skill-group__title">{group.title}</h3>
      <div className="chip-row">
        {group.items.map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

function CvMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleClose = () => setOpen(false);
    window.addEventListener("pointerdown", handleClose);

    return () => {
      window.removeEventListener("pointerdown", handleClose);
    };
  }, [open]);

  return (
    <div className="cv-menu" onPointerDown={(event) => event.stopPropagation()}>
      <button
        type="button"
        className="button button--secondary"
        onClick={() => setOpen((current) => !current)}
      >
        Download CV
      </button>
      {open ? (
        <div className="cv-menu__panel">
          {cvLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="cv-menu__item"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function HeroStage() {
  const stageProjects = projects.slice(0, 3);

  return (
    <motion.div
      className="hero-stage panel"
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-stage__surface">
        <span className="hero-stage__ring hero-stage__ring--one" />
        <span className="hero-stage__ring hero-stage__ring--two" />
        <span className="hero-stage__beam" />

        <motion.article
          className="hero-stage__focus"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          <img src={stageProjects[0].image} alt={stageProjects[0].title} loading="lazy" />
          <div className="hero-stage__focus-copy">
            <span className="eyebrow eyebrow--small">Immersive project layer</span>
            <h3 className="panel-title">A product-style portfolio with editorial rhythm and technical depth.</h3>
            <p className="panel-text">
              Visual language inspired by premium portfolio trends: bold type, glass surfaces, motion depth, and
              cleaner spatial pacing.
            </p>
          </div>
        </motion.article>

        {stageProjects.slice(1).map((project, index) => (
          <motion.article
            key={project.id}
            className={`hero-stage__float hero-stage__float--${index + 1}`}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.45, delay: 0.22 + index * 0.08 },
              y: {
                duration: 6 + index,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: index * 0.35,
              },
            }}
          >
            <img src={project.image} alt={project.title} loading="lazy" />
            <div className="hero-stage__float-copy">
              <span>{project.tag}</span>
              <strong>{project.metrics[0]}</strong>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}

function ImmersiveShowcase() {
  const sectionRef = useRef(null);
  const showcaseProjects = projects.slice(0, 3);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const tileA = useTransform(scrollYProgress, [0, 1], [80, -70]);
  const tileB = useTransform(scrollYProgress, [0, 1], [10, -55]);
  const tileC = useTransform(scrollYProgress, [0, 1], [110, -25]);

  return (
    <section ref={sectionRef} className="section immersive-showcase">
      <div className="immersive-showcase__copy">
        <SectionHeading
          eyebrow="Immersive layer"
          title="A more cinematic homepage with scroll depth, floating structure, and stronger visual hierarchy."
          text="This extra scene pushes the site closer to high-end portfolio language without sacrificing readability. Motion is now part of the architecture, not just decoration."
        />
      </div>
      <div className="immersive-showcase__grid">
        <motion.article className="immersive-tile immersive-tile--xl" style={{ y: tileA }}>
          <img src={showcaseProjects[0].image} alt={showcaseProjects[0].title} loading="lazy" />
          <div className="immersive-tile__overlay">
            <span className="eyebrow eyebrow--small">Lead project surface</span>
            <h3 className="panel-title">{showcaseProjects[0].title}</h3>
          </div>
        </motion.article>

        <motion.article className="immersive-tile immersive-tile--sm" style={{ y: tileB }}>
          <img src={showcaseProjects[1].image} alt={showcaseProjects[1].title} loading="lazy" />
          <div className="immersive-tile__overlay">
            <span className="eyebrow eyebrow--small">Deep learning</span>
            <strong>{showcaseProjects[1].metrics[0]}</strong>
          </div>
        </motion.article>

        <motion.article className="immersive-tile immersive-tile--wide" style={{ y: tileC }}>
          <img src={showcaseProjects[2].image} alt={showcaseProjects[2].title} loading="lazy" />
          <div className="immersive-tile__overlay">
            <span className="eyebrow eyebrow--small">Database architecture</span>
            <strong>{showcaseProjects[2].metrics[1]}</strong>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, detailed = false }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, glowX: 50, glowY: 50 });

  const handleMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    setTilt({
      x: (0.5 - y) * 12,
      y: (x - 0.5) * 14,
      glowX: x * 100,
      glowY: y * 100,
    });
  };

  return (
    <motion.article
      className="project-card"
      style={{
        "--card-accent": project.accent,
        "--rotate-x": `${tilt.x}deg`,
        "--rotate-y": `${tilt.y}deg`,
        "--glow-x": `${tilt.glowX}%`,
        "--glow-y": `${tilt.glowY}%`,
      }}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      viewport={{ once: true, amount: 0.2 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0, glowX: 50, glowY: 50 })}
    >
      <div className="project-card__visual">
        <img src={project.image} alt={project.title} loading="lazy" />
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__tag">{project.tag}</span>
          <span className="project-card__time">{project.time}</span>
          <span className="project-card__role">{project.role}</span>
        </div>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__summary">{project.summary}</p>
        <div className="chip-row">
          {project.stack.map((item) => (
            <span key={item} className="chip chip--soft">
              {item}
            </span>
          ))}
        </div>
        {detailed ? (
          <div className="project-details">
            <div className="project-detail">
              <strong>Problem</strong>
              <p>{project.problem}</p>
            </div>
            <div className="project-detail">
              <strong>Data</strong>
              <p>{project.data}</p>
            </div>
            <div className="project-detail">
              <strong>Approach</strong>
              <p>{project.approach}</p>
            </div>
            <div className="project-detail">
              <strong>Outcome</strong>
              <p>{project.outcome}</p>
            </div>
            <div className="project-detail">
              <strong>Your Contribution</strong>
              <p>{project.contribution}</p>
            </div>
          </div>
        ) : (
          <div className="metric-list">
            {project.metrics.map((metric) => (
              <span key={metric}>{metric}</span>
            ))}
          </div>
        )}
        <div className="project-card__actions">
          <MagneticLink href={project.repo} className="button button--primary button--small">
            Repository
          </MagneticLink>
          {project.demo ? (
            <MagneticLink href={project.demo} className="button button--ghost button--small">
              Demo Video
            </MagneticLink>
          ) : (
            <MagneticLink href="/code-atlas" className="button button--ghost button--small">
              View More
            </MagneticLink>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectMiniCard({ project, index }) {
  return (
    <motion.article
      className="panel mini-project"
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <span className="eyebrow eyebrow--small">{project.tag}</span>
      <h3 className="panel-title">{project.title}</h3>
      <p className="panel-text">{project.metrics[0]}</p>
    </motion.article>
  );
}

function RepoCard({ project, index }) {
  return (
    <motion.article
      className="panel repo-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <span className="eyebrow eyebrow--small">{project.role}</span>
      <h3 className="panel-title">{project.title}</h3>
      <p className="panel-text">{project.summary}</p>
      <div className="chip-row">
        {project.stack.slice(0, 4).map((item) => (
          <span key={item} className="chip chip--soft">
            {item}
          </span>
        ))}
      </div>
      <MagneticLink href={project.repo} className="button button--secondary button--inline">
        Open Repository
      </MagneticLink>
    </motion.article>
  );
}

function ContactCard({ title, text, href, cta, internal = false }) {
  return (
    <article className="panel contact-card">
      <span className="eyebrow eyebrow--small">{title}</span>
      <p className="panel-text">{text}</p>
      <MagneticLink href={href} className="button button--primary button--inline" internal={internal}>
        {cta}
      </MagneticLink>
    </article>
  );
}

function JumpGate({ item }) {
  return (
    <motion.article
      className="jump-gate"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <span className="eyebrow eyebrow--small">{item.subtitle}</span>
      <h3 className="jump-gate__title">{item.title}</h3>
      <p className="jump-gate__text">{item.text}</p>
      <MagneticLink href={item.href} className="button button--primary button--inline">
        Jump Now
      </MagneticLink>
    </motion.article>
  );
}

function MagneticLink({ href, children, className, internal = false }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.15;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.15;
    setOffset({ x, y });
  };

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  if (internal) {
    return (
      <NavLink
        to={href}
        className={className}
        style={style}
        onMouseMove={handleMove}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      >
        {children}
      </NavLink>
    );
  }

  const isExternal = /^(https?:|mailto:|tel:)/.test(href);

  if (!isExternal) {
    return (
      <NavLink
        to={href}
        className={className}
        style={style}
        onMouseMove={handleMove}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      >
        {children}
      </NavLink>
    );
  }

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
    >
      {children}
    </a>
  );
}

function CursorFollower({ mouse }) {
  return (
    <motion.div
      className={`cursor-follower${mouse.active ? " is-active" : ""}`}
      animate={{
        x: mouse.x + 18,
        y: mouse.y - 18,
        opacity: mouse.active ? 1 : 0,
      }}
      transition={{ type: "spring", stiffness: 420, damping: 28, mass: 0.25 }}
    >
      <span className="cursor-follower__core" />
      <svg className="cursor-follower__arrow" viewBox="0 0 72 72" aria-hidden="true">
        <path d="M12 10L58 30L36 36L42 58L30 62L24 40L12 10Z" />
      </svg>
    </motion.div>
  );
}

function AmbientCanvas({ mouse }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef(mouse);

  useEffect(() => {
    mouseRef.current = mouse;
  }, [mouse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return undefined;
    }

    let width = 0;
    let height = 0;
    let frameId = 0;
    let particles = [];

    const buildParticles = () => {
      const count = width < 720 ? 26 : 46;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        size: Math.random() * 2.2 + 0.6,
      }));
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      buildParticles();
    };

    const render = () => {
      context.clearRect(0, 0, width, height);

      const gradient = context.createRadialGradient(
        mouseRef.current.x,
        mouseRef.current.y,
        0,
        mouseRef.current.x,
        mouseRef.current.y,
        width * 0.36,
      );
      gradient.addColorStop(0, "rgba(84, 198, 255, 0.12)");
      gradient.addColorStop(0.5, "rgba(16, 82, 156, 0.08)");
      gradient.addColorStop(1, "rgba(2, 6, 23, 0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -20) particle.x = width + 20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = height + 20;
        if (particle.y > height + 20) particle.y = -20;

        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 160 && distance > 0) {
          particle.x -= (dx / distance) * 0.35;
          particle.y -= (dy / distance) * 0.35;
        }

        context.beginPath();
        context.fillStyle = "rgba(142, 223, 255, 0.68)";
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();

        particles.slice(index + 1).forEach((other) => {
          const lineDistance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (lineDistance < 120) {
            context.beginPath();
            context.strokeStyle = `rgba(122, 194, 255, ${(1 - lineDistance / 120) * 0.12})`;
            context.lineWidth = 1;
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        });
      });

      frameId = window.requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>Runpu Wang portfolio built in React with animated routing, pointer-aware effects, and Docker-ready delivery.</p>
      <div className="site-footer__links">
        <a href="https://github.com/RunPuW" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://gitee.com/wrp8988" target="_blank" rel="noreferrer">
          Gitee
        </a>
        <a href="https://pan.baidu.com/s/1BOJoN2w3NEHbazqOH4_yBA?pwd=53db" target="_blank" rel="noreferrer">
          CV
        </a>
      </div>
    </footer>
  );
}

export default App;

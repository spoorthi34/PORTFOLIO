/**
 * SPOORTHI K P — Portfolio Data & Configuration
 * ------------------------------------------------------------
 * Zero-build configuration: edit any entry below and refresh.
 *
 * LIVE CLIENT REGISTRATION BACKEND (No LinkedIn subscription needed!):
 *   1. Self-hosted Node.js/Express Backend (included in /server):
 *      Supports PostgreSQL, MongoDB, or JSON file storage out-of-the-box.
 *      Set endpoint: "/api/registrations" (same-origin) or "https://your-api.com/api/registrations".
 *   2. Formspree (https://formspree.io): set provider: "formspree" & paste your endpoint URL.
 *   3. Web3Forms (https://web3forms.com): set provider: "web3forms", endpoint: "https://api.web3forms.com/submit",
 *      and paste your access key into web3formsAccessKey.
 *   4. If the backend is offline or opened via file://, the app automatically falls back to
 *      Local Save + one-click Email & WhatsApp dispatch so no client lead is ever lost.
 */
window.PORTFOLIO_CONFIG = {
  registrationBackend: {
    provider: "api", // "api" | "formspree" | "web3forms" | "none"
    endpoint: "/api/registrations",
    healthEndpoint: "/api/health",
    web3formsAccessKey: "",
    adminKeyHeader: "", // Optional: leave empty on public sites; set in server/.env for admin GET/DELETE
  },
  owner: {
    name: "Spoorthi K P",
    firstName: "Spoorthi",
    lastName: "K P.",
    brand: "spoorthi.kp",
    location: "Udupi, Karnataka",
    email: "spoorthikp34@gmail.com",
    phone: "+91 9606011703",
    whatsapp: "919606011703",
    linkedin: "https://www.linkedin.com/in/spoorthi-k-p",
    linkedinLabel: "linkedin.com/in/spoorthi-k-p",
    github: "https://github.com/spoorthi34",
    githubLabel: "github.com/spoorthi34",
    availability: "UDUPI, KARNATAKA · OPEN TO PROJECTS & INTERNSHIPS",
    summary:
      "Full Stack Developer and AI Project Intern at Altimetrik with hands-on experience in Agentic AI, LLMs, Databricks and Snowflake. Builds web apps with React.js, Node.js, Python and REST APIs; built an AI code-repair agent that cut token usage by 65%. Hackathon winner and finalist (CGPA 9.56/10).",
    terminalRoles: [
      "AI Project Intern @ Altimetrik",
      "Full Stack Developer · React & Node.js",
      "Agentic AI & Data Pipeline Builder",
      "Custom Software & Database Architect",
    ],
  },

  floatingLabels: [
    "LangGraph",
    "React.js",
    "Databricks",
    "Snowflake",
    "Python",
    "PostgreSQL",
    "Docker",
    "Tree-sitter",
    "MediaPipe",
    "REST APIs",
    "Node.js",
    "MongoDB",
    "OpenCV",
    "DeepSeek-R1",
    "Supabase",
    "Terraform",
    "TypeScript",
    "AWS",
    "Kubernetes",
    "MySQL",
  ],

  education: [
    {
      school: "GM University, Davanagere",
      degree: "Bachelor of Technology (B.Tech), Information Science and Engineering",
      period: "Oct 2023 – Sep 2027",
      score: "CGPA: 9.56/10",
    },
    {
      school: "Mahatma Gandhi Memorial College, Udupi",
      degree: "Pre-University Course (PCMB)",
      period: "June 2020 – March 2022",
      score: "84%",
    },
    {
      school: "Manipal Junior College, Manipal",
      degree: "SSLC",
      period: "June 2019 – March 2020",
      score: "94.28%",
    },
  ],

  systems: [
    {
      id: "repomedic",
      index: "01",
      tab: "RepoMedic",
      tag: "AGENTIC AI · CLOSED-LOOP SYSTEM",
      title: "RepoMedic — Autonomous Code Repair Agent",
      subtitle: "Closed-loop LangGraph agent that triages issues, repairs code, and opens verified PRs.",
      description:
        "Built a closed-loop LangGraph agent that triages issues, navigates multi-file repositories, and opens verified pull requests automatically. Features an isolated self-correction loop that executes patches in Docker, parses compiler/pytest tracebacks, and re-patches until tests pass.",
      bullets: [
        "Closed-loop LangGraph agent triaging issues and navigating multi-file repositories end-to-end.",
        "Self-correction node executes patches inside isolated Docker containers and parses compiler/pytest tracebacks.",
        "Tree-sitter AST code search reduced LLM token usage by 65% compared to whole-repo prompting.",
      ],
      metricBadge: "65% fewer tokens",
      stack: ["TypeScript", "React", "LangGraph", "Tree-sitter", "Docker"],
      github: "https://github.com/spoorthi34",
      nodes: [
        { title: "Issue & Repo", sub: "Tree-sitter AST", log: "Indexing repository AST with Tree-sitter (65% fewer tokens)..." },
        { title: "LangGraph Agent", sub: "Triage & Patch Plan", log: "LangGraph agent triaged root cause and drafted minimal patch..." },
        { title: "Docker Sandbox", sub: "pytest & Traceback", log: "Running test suite in isolated Docker container; parsing traceback..." },
        { title: "Verified PR", sub: "Self-Corrected ✓", log: "All tests green ✓ Verified patch committed & Pull Request opened." },
      ],
    },
    {
      id: "anujnana",
      index: "02",
      tab: "AnuJnana",
      tag: "MULTI-AGENT AI · COMPUTER VISION",
      title: "AnuJnana — Multi-Agent Socratic Learning Compass",
      subtitle: "Gaze-adaptive quantum physics tutor powered by multi-agent reasoning & SSE.",
      description:
        "Built a multi-agent AI Socratic platform for quantum physics that identifies learner misconceptions and guides discovery without giving direct answers. Adapts explanation depth in real time using in-browser MediaPipe computer vision.",
      bullets: [
        "Multi-agent Socratic pipeline detects misconceptions and guides reasoning step-by-step.",
        "In-browser MediaPipe computer vision adapts depth to learner gaze and cognitive load.",
        "Streamed DeepSeek-R1 style reasoning over SSE with interactive wave simulations & 39 Vitest tests.",
      ],
      metricBadge: "39 Vitest tests",
      stack: ["React", "TypeScript", "Vite", "Tailwind", "Python", "LangGraph", "MediaPipe", "DeepSeek-R1", "Supabase", "SSE", "Vitest", "Netlify"],
      github: "https://github.com/spoorthi34",
      nodes: [
        { title: "MediaPipe CV", sub: "Gaze & Load", log: "Detecting gaze & cognitive load in-browser via MediaPipe..." },
        { title: "Socratic Agents", sub: "LangGraph + R1", log: "DeepSeek-R1 reasoning identifying misconception without spoiling..." },
        { title: "SSE Stream", sub: "Wave Simulations", log: "Streaming step-by-step Socratic hints & live wave simulation..." },
        { title: "Supabase + Tests", sub: "39 Vitest Passed", log: "Session state saved to Supabase ✓ 39/39 Vitest checks passing." },
      ],
    },
    {
      id: "neurobloom",
      index: "03",
      tab: "NEURO_BLOOM",
      tag: "ACCESSIBLE AI · EDTECH",
      title: "NEURO_BLOOM — Adaptive Learning Platform",
      subtitle: "AI-driven reading and study companion crafted for neurodivergent minds.",
      description:
        "Built an adaptive learning platform with client-side PDF ingestion, interactive SVG mind maps, and everyday analogies—engineered specifically to support learners with ADHD and dyslexia directly in the browser.",
      bullets: [
        "Client-side PDF ingestion with PDF.js transforms dense notes into interactive SVG mind maps & analogies.",
        "ADHD/dyslexia toolkit: Bionic Fast Reading, letter-differentiation shaders, focus spotlighting.",
        "Natural voice narration via Web Speech API and smooth Framer Motion micro-interactions.",
      ],
      metricBadge: "ADHD/Dyslexia UI",
      stack: ["React 18", "TypeScript", "Vite 5", "Tailwind CSS", "Radix UI", "Framer Motion", "PDF.js", "Web Speech API"],
      github: "https://github.com/spoorthi34",
      nodes: [
        { title: "Client PDF", sub: "PDF.js Parser", log: "Parsing PDF locally on client device via PDF.js..." },
        { title: "AI Simplifier", sub: "SVG Mind Maps", log: "Generating everyday analogies and interactive SVG mind map..." },
        { title: "Sensory Shaders", sub: "Bionic & Spotlight", log: "Applying Bionic Fast Reading & letter-differentiation shaders..." },
        { title: "Voice Output", sub: "Web Speech API", log: "Streaming accessible voice narration & focus mode ✓" },
      ],
    },
    {
      id: "altimetrik",
      index: "04",
      tab: "Altimetrik Pipelines",
      tag: "ENTERPRISE INTERNSHIP · JUNE 2026 – PRESENT",
      title: "Enterprise Data & AI Automation Workflows",
      subtitle: "Databricks + Snowflake analytics workflows paired with scalable AI agents.",
      description:
        "At Altimetrik Software Pvt Ltd (Bengaluru), I engineer data transformation and processing workflows across Databricks and Snowflake to power analytics, while applying AI Agents and LLMs to automate business operations.",
      bullets: [
        "Built scalable data transformation and processing pipelines using Databricks and Snowflake.",
        "Supported enterprise analytics with clean, reliable SQL and Python workflow automation.",
        "Applied AI Agents, LLMs, and Generative AI to automate real-world business use cases.",
      ],
      metricBadge: "Databricks · Snowflake",
      stack: ["Databricks", "Snowflake", "Python", "SQL", "AI Agents", "LLMs", "Generative AI"],
      github: "https://github.com/spoorthi34",
      nodes: [
        { title: "Raw Data", sub: "Business Sources", log: "Ingesting structured & semi-structured datasets..." },
        { title: "Databricks", sub: "Transform & ETL", log: "Executing distributed transformation workflows in Databricks..." },
        { title: "Snowflake", sub: "Analytics Ready", log: "Loading curated tables into Snowflake analytics warehouse..." },
        { title: "AI Agents", sub: "LLM Automation", log: "Automating business insights & actions via Generative AI ✓" },
      ],
    },
  ],

  hackathons: [
    { name: "Ignitron 2025 · Pixel Craft", date: "Dec 2025", desc: "Design & build sprint at GM University.", badge: "Winner · GM University" },
    { name: "Ignitron 2025 · Mind Matrix", date: "Dec 2025", desc: "Technical problem-solving competition.", badge: "Winner · GM University" },
    { name: "StackSphere Paper", date: "Jul 2025", desc: "Technical paper presentation at JIT Davanagere.", badge: "Winner · JIT Davanagere" },
    { name: "Ignitron Pre-Events", date: "Dec 2025", desc: "Tech Blog & Hidden Fun challenges.", badge: "Runner-Up" },
    { name: "Monaithon & Hackfest", date: "National", desc: "National hackathon hosted by JNNCE Shivamogga.", badge: "Finalist" },
    { name: "Hackshetra", date: "National", desc: "National hackathon hosted by VVCE Mysuru.", badge: "Finalist" },
    { name: "MTD Marathon", date: "National", desc: "National hackathon hosted by GSSS-TEW Mysuru.", badge: "Finalist" },
  ],

  journey: [
    {
      id: "gmu",
      label: "B.TECH & LEADERSHIP",
      org: "GM University",
      role: "B.Tech ISE · Student Coordinator",
      period: "Oct 2023 – Sep 2027",
      location: "Davanagere, Karnataka",
      badge: "CGPA 9.56/10",
      description:
        "Pursuing Information Science & Engineering with a 9.56/10 CGPA while actively leading placement, student affairs, and coding community initiatives.",
      bullets: [
        "Placement and Student Coordinator supporting peer career readiness and campus recruitment.",
        "Active Member of Student Affairs and Official Coding Club at GM University.",
        "Won Ignitron 2025 (Pixel Craft & Mind Matrix) and StackSphere Paper Presentation.",
        "Finalist across 4 national hackathons: Monaithon, Hackfest, Hackshetra, and MTD Marathon.",
      ],
      stack: ["DSA", "OOP", "DBMS", "OS", "Computer Networks", "C/C++", "Python", "SQL"],
    },
    {
      id: "learndepth",
      label: "INTERNSHIP",
      org: "LearnDepth Academy",
      role: "Machine Learning Intern",
      period: "Aug 2026 – Sep 2026",
      location: "Remote",
      badge: "ML & EDA",
      description:
        "Hands-on remote internship focused on real-world dataset engineering, model evaluation, and industry-standard ML workflows.",
      bullets: [
        "Developed and evaluated machine learning models on real-world datasets using Python.",
        "Executed thorough data preprocessing, feature engineering, and Exploratory Data Analysis (EDA).",
        "Learned end-to-end ML workflows and deployment practices through industry mentorship.",
      ],
      stack: ["Python", "NumPy", "Pandas", "TensorFlow", "EDA", "Machine Learning"],
    },
    {
      id: "altimetrik",
      label: "CURRENT ROLE",
      org: "Altimetrik Software",
      role: "AI Project Intern",
      period: "June 2026 – Present",
      location: "Bengaluru, Karnataka",
      badge: "AI & Data",
      description:
        "Building analytics-ready data transformation workflows and scalable Generative AI / Agentic automation solutions for enterprise business use cases.",
      bullets: [
        "Built data transformation and processing workflows using Databricks and Snowflake.",
        "Applied AI Agents, LLMs, and Generative AI to automate real-world business use cases.",
        "Collaborated on scalable full-stack & data solutions supporting downstream analytics.",
      ],
      stack: ["Databricks", "Snowflake", "AI Agents", "LLMs", "Generative AI", "Python", "SQL"],
    },
  ],

  skills: [
    {
      category: "LANGUAGES & DATABASES",
      items: [
        { name: "Python", tier: "prod", level: 95, where: "Altimetrik AI workflows, LearnDepth ML models, AnuJnana backend, OpenCV & automation." },
        { name: "JavaScript", tier: "prod", level: 92, where: "Full-stack React.js, Node.js, Express.js web apps and REST API services." },
        { name: "TypeScript", tier: "prod", level: 90, where: "RepoMedic, AnuJnana, and NEURO_BLOOM typed React & agent architectures." },
        { name: "SQL", tier: "prod", level: 92, where: "Snowflake analytics, relational schema design, queries, and DBMS coursework." },
        { name: "PostgreSQL", tier: "proj", level: 88, where: "Relational database architecture, Supabase backend (AnuJnana), and client DB design." },
        { name: "MySQL", tier: "proj", level: 86, where: "Custom relational schemas, normalized transactional apps, and REST API persistence." },
        { name: "MongoDB", tier: "proj", level: 84, where: "MERN stack applications, flexible document models, and fast CRUD APIs." },
        { name: "SQLite", tier: "proj", level: 82, where: "Lightweight embedded databases for local tooling and rapid prototypes." },
        { name: "C", tier: "core", level: 80, where: "Core DSA, memory fundamentals, and academic systems programming." },
        { name: "C++", tier: "core", level: 82, where: "Object-Oriented Programming, competitive problem solving, and DSA Phase II." },
      ],
    },
    {
      category: "AI / ML & COMPUTER VISION",
      items: [
        { name: "AI Agents", tier: "prod", level: 94, where: "Altimetrik automation, RepoMedic closed-loop agent, and AnuJnana Socratic agents." },
        { name: "LLMs", tier: "prod", level: 92, where: "Enterprise Generative AI workflows, prompt engineering, and AST-optimized context." },
        { name: "Generative AI", tier: "prod", level: 92, where: "Altimetrik business automation, NEURO_BLOOM analogies, and AI content pipelines." },
        { name: "LangGraph", tier: "proj", level: 90, where: "State-graph agent orchestration in RepoMedic & AnuJnana multi-agent compass." },
        { name: "DeepSeek-R1", tier: "proj", level: 85, where: "Streamed step-by-step Socratic reasoning over SSE in AnuJnana." },
        { name: "Machine Learning", tier: "prod", level: 88, where: "LearnDepth Academy internship: preprocessing, EDA, training & evaluation." },
        { name: "OpenCV", tier: "cert", level: 85, where: "Image processing & computer vision (Udemy certified, Feb 2026)." },
        { name: "MediaPipe", tier: "proj", level: 84, where: "Real-time in-browser gaze & cognitive load tracking in AnuJnana." },
        { name: "OCR", tier: "core", level: 78, where: "Document text extraction workflows paired with AI preprocessing." },
        { name: "TensorFlow", tier: "core", level: 78, where: "Deep learning & ML prototyping experiments." },
        { name: "NumPy", tier: "proj", level: 86, where: "Numerical preprocessing, arrays, and ML evaluation pipelines." },
        { name: "Pandas", tier: "proj", level: 88, where: "Data wrangling, EDA, and transformation scripts at LearnDepth & Altimetrik." },
      ],
    },
    {
      category: "WEB DEVELOPMENT",
      items: [
        { name: "React.js", tier: "prod", level: 95, where: "RepoMedic, AnuJnana, NEURO_BLOOM (React 18), and custom client web platforms." },
        { name: "Node.js", tier: "prod", level: 88, where: "RESTful backend APIs, server-side scripting, and MERN stack services." },
        { name: "Express.js", tier: "proj", level: 86, where: "Clean middleware routing, API validation, and database integration." },
        { name: "REST APIs", tier: "prod", level: 92, where: "Designed, documented, and tested production-style API endpoints." },
        { name: "HTML5", tier: "prod", level: 94, where: "Semantic accessible markup powering responsive web apps." },
        { name: "CSS3", tier: "prod", level: 92, where: "Modern layouts, custom animations, themes, and responsive design systems." },
        { name: "Tailwind CSS", tier: "proj", level: 92, where: "Rapid UI engineering in AnuJnana and NEURO_BLOOM." },
        { name: "Bootstrap", tier: "core", level: 82, where: "Responsive grids and rapid dashboard prototypes." },
        { name: "Framer Motion", tier: "proj", level: 85, where: "Fluid micro-interactions and sensory animations in NEURO_BLOOM." },
        { name: "Radix UI", tier: "proj", level: 82, where: "Accessible dialog, tooltip, and interactive UI primitives in NEURO_BLOOM." },
        { name: "SSE", tier: "proj", level: 84, where: "Server-Sent Events streaming real-time LLM reasoning tokens in AnuJnana." },
        { name: "PDF.js", tier: "proj", level: 82, where: "Client-side PDF ingestion without server uploads in NEURO_BLOOM." },
        { name: "Web Speech API", tier: "proj", level: 80, where: "Accessible voice narration for neurodivergent learners in NEURO_BLOOM." },
        { name: "Postman", tier: "prod", level: 88, where: "API contract testing, collections, and debugging across projects." },
      ],
    },
    {
      category: "CLOUD, DATA & DEVOPS",
      items: [
        { name: "Databricks", tier: "prod", level: 88, where: "Data transformation and processing workflows at Altimetrik Software." },
        { name: "Snowflake", tier: "prod", level: 90, where: "Altimetrik analytics workflows + 6 Snowflake University On-Demand Badges (Aug 2026)." },
        { name: "Docker", tier: "proj", level: 88, where: "Isolated test/patch execution sandboxes in RepoMedic self-correction loop." },
        { name: "Git & GitHub", tier: "prod", level: 94, where: "Version control, PR workflows, automated RepoMedic pull requests, collaboration." },
        { name: "Supabase", tier: "proj", level: 84, where: "Hosted PostgreSQL, auth, and session persistence for AnuJnana." },
        { name: "AWS (Basics)", tier: "core", level: 74, where: "Core cloud concepts, compute/storage fundamentals, and deployment readiness." },
        { name: "Kubernetes", tier: "core", level: 72, where: "Container orchestration concepts and cloud-native DevOps workflow foundation." },
        { name: "Terraform", tier: "core", level: 72, where: "Infrastructure-as-code fundamentals for repeatable cloud environments." },
        { name: "Tree-sitter", tier: "proj", level: 86, where: "AST code parsing in RepoMedic delivering a 65% token reduction." },
        { name: "Netlify & Vercel", tier: "prod", level: 90, where: "CI/CD web hosting and preview deployments (AnuJnana & portfolio sites)." },
        { name: "Vite & Vitest", tier: "proj", level: 86, where: "Ultra-fast bundling and 39 automated unit tests in AnuJnana." },
      ],
    },
    {
      category: "CORE CS & CERTIFICATIONS",
      items: [
        { name: "DSA", tier: "cert", level: 90, where: "DSA Phase II certified + daily problem solving and national hackathons." },
        { name: "OOP", tier: "core", level: 90, where: "Strong modular architecture across C++, Python, and TypeScript." },
        { name: "DBMS", tier: "prod", level: 92, where: "Normalization, indexing, transactions, SQL/NoSQL design for custom DB services." },
        { name: "Operating Systems", tier: "core", level: 84, where: "Processes, concurrency, memory management, and B.Tech ISE core." },
        { name: "Computer Networks", tier: "core", level: 84, where: "HTTP/REST, SSE streaming, TCP/IP, security & web architecture." },
        { name: "Cybersecurity", tier: "cert", level: 78, where: "School of Digital Technical Competency Development (2024–2026)." },
        { name: "Blockchain", tier: "cert", level: 76, where: "School of Digital Technical Competency Development (2024–2026)." },
        { name: "MERN Stack", tier: "cert", level: 88, where: "Certified full-stack training covering MongoDB, Express, React, and Node." },
      ],
    },
  ],

  roomGroups: [
    {
      title: "RECOGNITION & WINS",
      dot: "#c8ff2e",
      items: [
        {
          pin: 1,
          year: "DEC 2025",
          badge: "1st Place · Winner",
          title: "Ignitron 2025 — Winner",
          sub: "Pixel Craft & Mind Matrix · GM University",
          story: "Clinched double wins across creative UI design (Pixel Craft) and analytical problem solving (Mind Matrix).",
        },
        {
          pin: 2,
          year: "JUL 2025",
          badge: "1st Place · Winner",
          title: "StackSphere Paper — Winner",
          sub: "Paper Presentation · JIT Davanagere",
          story: "Awarded top honors for presenting innovative research and technical architecture at StackSphere.",
        },
        {
          pin: 3,
          year: "DEC 2025",
          badge: "Runner-Up",
          title: "Ignitron Pre-Events — Runner-Up",
          sub: "Tech Blog & Hidden Fun · GM University",
          story: "Recognized for clear technical writing and rapid puzzle solving during Ignitron 2025 pre-events.",
        },
      ],
    },
    {
      title: "NATIONAL HACKATHON FINALIST",
      dot: "#60a5fa",
      items: [
        {
          pin: 4,
          year: "NATIONAL",
          badge: "Finalist",
          title: "Monaithon & Hackfest",
          sub: "JNNCE Shivamogga",
          story: "Built and pitched working AI & full-stack prototypes to reach the finals at two national hackathons.",
        },
        {
          pin: 5,
          year: "NATIONAL",
          badge: "Finalist",
          title: "Hackshetra",
          sub: "VVCE Mysuru",
          story: "Selected among top national teams for building a high-impact software solution under tight sprint deadlines.",
        },
        {
          pin: 6,
          year: "NATIONAL",
          badge: "Finalist",
          title: "MTD Marathon",
          sub: "GSSS-TEW Mysuru",
          story: "Competed across intensive build rounds and advanced to the finals as a core full-stack developer.",
        },
      ],
    },
    {
      title: "LEADERSHIP & CAMPUS",
      dot: "#fb923c",
      items: [
        {
          pin: 7,
          year: "2023 – PRESENT",
          badge: "Active Leader",
          title: "Placement & Student Coordinator",
          sub: "GM University · Student Affairs & Official Coding Club",
          story: "Coordinating campus placements, mentoring student developers, and organizing tech initiatives across GM University.",
        },
      ],
    },
    {
      title: "CERTIFICATIONS",
      dot: "#e2e8f0",
      items: [
        {
          pin: 8,
          year: "AUG 2026",
          badge: "6 Badges",
          title: "Snowflake On-Demand (6 Badges)",
          sub: "Snowflake University",
          story: "Completed 6 hands-on cloud data warehousing, transformation, and analytics badges on Snowflake University.",
        },
        {
          pin: 9,
          year: "2024 – 2026",
          badge: "Multi-Certified",
          title: "OpenCV Computer Vision & Core Stack",
          sub: "Udemy (Feb 2026) · DSA Phase II, Cybersecurity, Blockchain, MERN",
          story: "Hands-on credentials spanning Image Processing & OpenCV, DSA Phase II, Cybersecurity, Blockchain, and full MERN Stack.",
        },
      ],
    },
  ],

  services: [
    {
      id: "custom-software",
      index: "01",
      title: "Custom Software Development",
      tagline: "Tailored internal tools, backend systems, REST APIs, and AI-powered automation.",
      highlights: [
        "Business workflow automation & AI/LLM agents",
        "Custom REST APIs & backend microservices",
        "Internal dashboards, PDF/OCR tools & integrations",
        "Dockerized delivery with clean documentation",
      ],
      stack: ["Python", "Node.js", "LangGraph", "REST APIs", "Docker"],
      turnaround: "2 – 6 weeks",
      icon: "cpu",
    },
    {
      id: "web-development",
      index: "02",
      title: "Full Stack Web Development",
      tagline: "End-to-end web applications powered by React.js, Node.js, SQL/NoSQL databases, AI agents & Docker.",
      highlights: [
        "Responsive React.js frontends & Node.js REST APIs",
        "MongoDB & PostgreSQL database design and integration",
        "LangGraph AI agent workflows embedded into web apps",
        "Dockerized builds for reliable, one-command deployment",
      ],
      stack: ["React.js", "Node.js", "MongoDB", "PostgreSQL", "LangGraph", "Docker"],
      turnaround: "1 – 4 weeks",
      icon: "globe",
    },
    {
      id: "database-development",
      index: "03",
      title: "Database Development",
      tagline: "Scalable relational & NoSQL schemas, query optimization, and analytics pipelines.",
      highlights: [
        "Normalized SQL & flexible NoSQL schema design",
        "Performance tuning, indexing & data migrations",
        "ETL transformation workflows (Databricks / Snowflake)",
        "Secure backups, constraints & API-ready data layers",
      ],
      stack: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Snowflake"],
      turnaround: "1 – 3 weeks",
      icon: "database",
    },
  ],
};

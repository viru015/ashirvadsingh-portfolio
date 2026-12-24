export interface AboutCardData {
  id: string;
  label: string;
  sub: string;
  summary: string;
  highlights: string[];
}

export interface ProfileOverviewItem {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export const aboutBioDetails = {
  toggleLabel: "More about my background",
  points: [
    "Studying B.Tech in Computer Science & Engineering (2026–2030) at Siksha 'O' Anusandhan (ITER), Bhubaneswar, Odisha, after completing schooling at Chinmaya Vidyalaya, Bokaro Steel City.",
    "Building practical end-to-end applications across full-stack web engineering (React, TypeScript, Java, Spring Boot, PostgreSQL, Supabase), native Android development (Kotlin, Jetpack Compose), and applied AI integrations.",
    "Learning through independent product builds—Elyqor, DigKey, DocBack, and CivicFix—while strengthening Java fundamentals, Data Structures and Algorithms, and participating in hackathons and events such as HackOUTR (HACKFEST 2026), Adaptics Open Innovation Hackathon, HackerRank Orchestrate, IDEATE SENIOR (NIRMAN 6.0), and IEEE Techtonic.",
  ],
};

export const aboutCards: AboutCardData[] = [
  {
    id: "education",
    label: "B.Tech CSE",
    sub: "Siksha 'O' Anusandhan, ITER",
    summary:
      "B.Tech Computer Science and Engineering undergraduate (2026–2030) in Bhubaneswar, Odisha; alumnus of Chinmaya Vidyalaya, Bokaro Steel City.",
    highlights: [
      "Core study in Java, Data Structures & Algorithms, and OOP",
      "Relational modeling with PostgreSQL & Hibernate/JPA",
      "Applying coursework through full-stack and Android builds",
    ],
  },
  {
    id: "focus",
    label: "Development Focus",
    sub: "Full-stack, Android & AI",
    summary:
      "Designing complete user-facing applications where clean interfaces connect reliably to structured backend APIs, databases, and AI capabilities.",
    highlights: [
      "Full-stack web apps with React, TypeScript, Java & Spring Boot",
      "Real-time AI voice & scoring pipelines (Gemini Live, NVIDIA AI)",
      "Native Android digital-wellbeing engineering in Kotlin & Jetpack Compose",
    ],
  },
  {
    id: "status",
    label: "Independent Builder",
    sub: "Projects & hackathons",
    summary:
      "Shipping independent software products and iterating rapidly in hackathon environments to solve practical problems and learn backend systems.",
    highlights: [
      "4 featured projects: Elyqor, DigKey, DocBack, and CivicFix",
      "Hackathons & competitions including HackOUTR, Adaptics, HackerRank Orchestrate, DSA WAR & IEEE Techtonic",
      "Exploring API security, containerized services, and cloud deployments",
    ],
  },
];

export const professionalProfile: ProfileOverviewItem[] = [
  {
    id: "academic",
    label: "Academic Background",
    value: "B.Tech Computer Science & Engineering (2026–2030)",
    detail:
      "Siksha 'O' Anusandhan (ITER), Bhubaneswar, Odisha · Chinmaya Vidyalaya, Bokaro Steel City",
  },
  {
    id: "interests",
    label: "Technical Interests",
    value: "Software Engineering, Backend Systems & Applied AI",
    detail:
      "API design, relational persistence, native mobile architecture, and human-centered product workflows",
  },
  {
    id: "focus-area",
    label: "Development Focus",
    value: "End-to-End Web, Android & AI Products",
    detail:
      "Connecting React/TypeScript and Jetpack Compose interfaces with Spring Boot, FastAPI, PostgreSQL & Supabase",
  },
  {
    id: "projects",
    label: "Selected Projects",
    value: "Elyqor · DigKey · DocBack · CivicFix",
    detail:
      "Four shipped independent and team applications spanning AI voice interviews, Android wellbeing, document vaults, and civic tech",
  },
  {
    id: "hackathons",
    label: "Hackathon Participation",
    value: "HackOUTR · Adaptics · HackerRank Orchestrate · IDEATE SENIOR · IEEE Techtonic",
    detail:
      "Rapid prototyping, multilingual civic mapping, AI ideation, and multi-round algorithmic problem solving",
  },
  {
    id: "current",
    label: "Current Areas",
    value: "Java, DSA, Spring Boot & Production Full-Stack",
    detail:
      "Deepening backend architecture, database migrations, automated problem solving, and deployment workflows",
  },
];

export type SkillStage = "Used in Projects" | "Currently Learning & Used in Projects";

export interface SkillDetail {
  name: string;
  category: string;
  stage: SkillStage;
  purpose: string;
  usage: string;
  projects: string[];
  learningNote?: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  { title: "Programming", items: ["Java"] },
  { title: "Frontend", items: ["React", "TypeScript", "HTML", "CSS"] },
  { title: "Backend & Database", items: ["Spring Boot", "Supabase", "PostgreSQL"] },
  { title: "Android Development", items: ["Kotlin", "Jetpack Compose", "Android Development"] },
  { title: "Tools & Technologies", items: ["Git", "GitHub", "OpenStreetMap"] },
];

export const skillDetails: Record<string, SkillDetail> = {
  Java: {
    name: "Java",
    category: "Programming",
    stage: "Currently Learning & Used in Projects",
    purpose: "Object-oriented backend engineering, API services, and core programming fundamentals.",
    usage:
      "Used to build Spring Boot backend REST APIs, authentication flows, database persistence, and WebSocket relays.",
    projects: ["Elyqor", "DocBack"],
    learningNote: "Currently strengthening Java fundamentals alongside Spring Boot backend architecture.",
  },
  React: {
    name: "React",
    category: "Frontend",
    stage: "Used in Projects",
    purpose: "Building interactive, component-driven web user interfaces and multi-view application flows.",
    usage:
      "Used for interview rooms, dashboards, document vaults, and civic reporting interfaces with responsive state management.",
    projects: ["Elyqor", "DocBack", "CivicFix"],
  },
  TypeScript: {
    name: "TypeScript",
    category: "Frontend",
    stage: "Used in Projects",
    purpose: "Static typing across frontend components, API response contracts, and application state.",
    usage:
      "Used across full-stack React applications and this portfolio to catch integration issues early and keep components maintainable.",
    projects: ["Elyqor", "DocBack", "CivicFix"],
  },
  HTML: {
    name: "HTML",
    category: "Frontend",
    stage: "Used in Projects",
    purpose: "Semantic document structure, accessible landmarks, forms, and media containers.",
    usage:
      "Forms the accessible structural foundation across all web interfaces, dialogs, and responsive page layouts.",
    projects: ["Elyqor", "DocBack", "CivicFix"],
  },
  CSS: {
    name: "CSS",
    category: "Frontend",
    stage: "Used in Projects",
    purpose: "Responsive styling, visual hierarchy, glassmorphism surfaces, and UI transitions.",
    usage:
      "Used with Tailwind CSS and custom stylesheets to craft responsive layouts, accessible focus states, and smooth interactions.",
    projects: ["Elyqor", "DocBack", "CivicFix"],
  },
  "Spring Boot": {
    name: "Spring Boot",
    category: "Backend & Database",
    stage: "Currently Learning & Used in Projects",
    purpose: "Production-structured Java backend REST APIs, security, and database orchestration.",
    usage:
      "Used to handle authentication (JWT & OAuth), document organization, backend service bridging, and PostgreSQL integration.",
    projects: ["Elyqor", "DocBack"],
    learningNote: "Active learning focus—building deeper backend patterns with Spring Boot and Java.",
  },
  Supabase: {
    name: "Supabase",
    category: "Backend & Database",
    stage: "Used in Projects",
    purpose: "Managed PostgreSQL backend, authentication, and storage for rapid full-stack apps.",
    usage:
      "Used to persist and query civic complaint records, media evidence, and status updates.",
    projects: ["CivicFix"],
  },
  PostgreSQL: {
    name: "PostgreSQL",
    category: "Backend & Database",
    stage: "Used in Projects",
    purpose: "Relational SQL storage for structured application data, user profiles, and histories.",
    usage:
      "Used via Neon PostgreSQL in Elyqor for interview transcripts/scores and with Hibernate/JPA in DocBack.",
    projects: ["Elyqor", "DocBack"],
  },
  Kotlin: {
    name: "Kotlin",
    category: "Android Development",
    stage: "Used in Projects",
    purpose: "Primary language for modern, concise, null-safe native Android application logic.",
    usage:
      "Used to implement focus sessions, application blocking logic, screen-time insights, and restart persistence.",
    projects: ["DigKey"],
  },
  "Jetpack Compose": {
    name: "Jetpack Compose",
    category: "Android Development",
    stage: "Used in Projects",
    purpose: "Declarative native Android UI toolkit for responsive screens and interactive controls.",
    usage:
      "Used to build DigKey's dashboard highlights, scheduled focus controls, and session history views.",
    projects: ["DigKey"],
  },
  "Android Development": {
    name: "Android Development",
    category: "Android Development",
    stage: "Used in Projects",
    purpose: "Building reliable native mobile tools with device-level lifecycle and state persistence.",
    usage:
      "Applied to maintain active app restrictions across device restarts alongside emergency recovery flows.",
    projects: ["DigKey"],
  },
  Git: {
    name: "Git",
    category: "Tools & Technologies",
    stage: "Used in Projects",
    purpose: "Version control, branching, and safe iteration across individual and team projects.",
    usage: "Used across all codebases for managing feature changes, history, and collaboration.",
    projects: ["Elyqor", "DigKey", "DocBack", "CivicFix"],
  },
  GitHub: {
    name: "GitHub",
    category: "Tools & Technologies",
    stage: "Used in Projects",
    purpose: "Source hosting, repository documentation, showcase pages, and team collaboration.",
    usage:
      "Hosts all featured repositories (including collaborative hackathon work on CivicFix) and project documentation.",
    projects: ["Elyqor", "DigKey", "DocBack", "CivicFix"],
  },
  OpenStreetMap: {
    name: "OpenStreetMap",
    category: "Tools & Technologies",
    stage: "Used in Projects",
    purpose: "Open geospatial mapping for visualizing reported coordinates and nearby locations.",
    usage:
      "Integrated alongside GPS capture to map civic complaint locations accurately on an interactive view.",
    projects: ["CivicFix"],
  },
};

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectFeatureDetail {
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  problem: string;
  purpose: string;
  whyBuilt: string;
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    ai?: string;
  };
  features: ProjectFeatureDetail[];
  challengesAndSolutions?: string[];
  tech: string[];
  github: string;
  liveUrl?: string;
  featured?: boolean;
  highlight?: string;
  image: string;
  imageAlt: string;
  screenshots: ProjectScreenshot[];
}

export const projectsData: ProjectItem[] = [
  {
    id: "elyqor",
    name: "Elyqor",
    category: "AI-Powered Interview Platform",
    subcategory: "Real-Time Voice & Interview Simulation",
    description:
      "Elyqor is an AI-powered interview preparation platform designed to simulate realistic interview experiences. It combines interactive voice-based and text-based interviews with AI-powered question generation, answer evaluation and performance feedback.",
    problem:
      "Preparing for technical and behavioral interviews is challenging with static question lists that cannot hold a spoken conversation, adapt follow-up questions, or provide structured scoring.",
    purpose:
      "To simulate realistic written and spoken interviews with role-tailored questions, structured evaluation, and trackable score trends over time.",
    whyBuilt:
      "Built to combine full-stack Java/Python service engineering with real-time conversational voice AI so candidates can practice deliberately before actual interviews.",
    architecture: {
      frontend:
        "React, TypeScript, and Tailwind CSS (Vite) single-page application featuring a written interview room, live voice studio with audio indicators, dashboard analytics, and browser-local camera preview.",
      backend:
        "Java 21 Spring Boot REST API and WebSocket voice relay (JWT + Google OAuth, Flyway migrations) paired with a Python FastAPI AI orchestration microservice.",
      database:
        "Managed Neon PostgreSQL storing user profiles, interview configurations, session transcripts, and structured evaluation reports.",
      ai:
        "Gemini Live API powers real-time spoken voice interview sessions, while NVIDIA AI powers interview question generation, structured answer evaluation, and scoring.",
    },
    features: [
      {
        title: "Real-time voice interview sessions (Gemini Live)",
        detail: "Interactive spoken interviewer responses and live conversational sessions with audio feedback.",
      },
      {
        title: "AI question generation & NVIDIA AI answer evaluation",
        detail: "Generates role-tailored prompts and evaluates responses with structured scoring and feedback.",
      },
      {
        title: "Google OAuth & email/password authentication",
        detail: "Supports signing in with Google OAuth or email and password with per-user session ownership.",
      },
      {
        title: "Personalized dashboard, profile & interview setup",
        detail: "Configure interview preferences and track completed sessions, scores, and focus areas.",
      },
      {
        title: "Local-only camera preview",
        detail: "Optional webcam preview runs strictly in the local browser; camera video is never transmitted to the AI.",
      },
      {
        title: "Production deployment",
        detail: "Deployed live across frontend, Spring Boot backend, FastAPI AI service, and Neon PostgreSQL.",
      },
    ],
    challengesAndSolutions: [
      "Kept webcam self-preview strictly local in the browser so candidates can check posture/framing without transmitting video streams to AI services.",
      "Coordinated Java Spring Boot WebSocket/REST security with a dedicated Python FastAPI AI service to keep AI provider credentials server-side.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "NVIDIA AI",
      "Neon PostgreSQL",
      "Gemini Live API",
    ],
    github: "https://github.com/viru015/ELYQOR",
    liveUrl: "https://elyqor-frontend.onrender.com",
    featured: true,
    highlight: "Real-Time AI Voice Interviewing",
    image: "/projects/elyqor.png",
    imageAlt: "Elyqor live web application landing page and interview studio preview",
    screenshots: [
      {
        src: "/projects/elyqor.png",
        alt: "Elyqor landing page and studio preview",
        caption: "Live landing page and interactive Elyqor Studio preview.",
      },
      {
        src: "/projects/elyqor-voice.png",
        alt: "Elyqor real-time AI voice interview studio",
        caption: "Real-time AI voice interview room with live interviewer orb and microphone status.",
      },
      {
        src: "/projects/elyqor-setup.png",
        alt: "Elyqor interview setup screen",
        caption: "Interview configuration for choosing text mode or real-time AI voice mode.",
      },
      {
        src: "/projects/elyqor-dashboard.png",
        alt: "Elyqor dashboard and score progress",
        caption: "Personalized dashboard tracking score progress and focus areas.",
      },
    ],
  },
  {
    id: "digkey",
    name: "DigKey",
    category: "Android Application",
    subcategory: "Digital Wellbeing",
    description:
      "A personal digital-wellbeing and self-control application designed to help people manage their own device usage.",
    problem:
      "Excessive device usage can distract from studies, sleep, and real-world priorities, while many existing blockers are parental-control oriented rather than self-control focused.",
    purpose:
      "To put practical self-control tools in the user's own hands through scheduled focus sessions, app restrictions, and usage insights.",
    whyBuilt:
      "Developed to explore native Android engineering with Kotlin and Jetpack Compose while solving everyday screen-time distractions.",
    architecture: {
      frontend:
        "Native Android UI built with Kotlin and Jetpack Compose for the Highlights dashboard, Focus Controls, and session history.",
      backend:
        "On-device Android restriction enforcement and background persistence that restores active restrictions after device restart.",
      database:
        "Local on-device storage recording focus sessions, restriction schedules, screen-time insights, and emergency recovery state.",
    },
    features: [
      {
        title: "Focus sessions & scheduled blocks",
        detail: "Start immediate focus sessions or configure recurring schedules to limit distracting apps.",
      },
      {
        title: "Persistent restrictions after restart",
        detail: "Active blocking rules survive device reboots so focus sessions remain reliable.",
      },
      {
        title: "Screen-time insights & session history",
        detail: "Review usage patterns and past focus sessions from the Android dashboard.",
      },
      {
        title: "Emergency recovery & bypass",
        detail: "Built-in safeguard allowing deliberate recovery when urgent device access is required.",
      },
    ],
    challengesAndSolutions: [
      "Ensured focus restrictions persist reliably even if the device restarts during an active session.",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Android"],
    github: "https://github.com/viru015/Diskey-Showcase",
    image: "/projects/digkey.png",
    imageAlt: "DigKey Android Highlights dashboard and Focus Controls screenshots",
    screenshots: [
      {
        src: "/projects/digkey.png",
        alt: "DigKey Android Highlights dashboard and Focus Controls",
        caption: "Highlights screen-time overview alongside active Focus Controls.",
      },
    ],
  },
  {
    id: "docback",
    name: "DocBack",
    category: "Full-Stack Web Application",
    subcategory: "Document Management",
    description:
      "A private student document-management platform that helps students organize academic, identity, financial, and career documents in one place.",
    problem:
      "Students often scatter important documents across phones, emails, and physical folders, making it hard to retrieve records or catch upcoming expiry dates on time.",
    purpose:
      "To provide a single private workspace where students can upload, categorize, search, preview, and back up important records.",
    whyBuilt:
      "Built to practice full-stack Spring Boot, Hibernate/JPA, PostgreSQL, and React/TypeScript development around a real student workflow.",
    architecture: {
      frontend:
        "React and TypeScript web interface offering folder navigation, search/sorting/filtering, inline previews, and expiry deadline alerts.",
      backend:
        "Java Spring Boot REST API managing student profiles, document organization, backup/recovery workflows, and activity history.",
      database:
        "PostgreSQL with Hibernate/JPA for structured document metadata, categories, and audit logs paired with private per-user document storage.",
    },
    features: [
      {
        title: "Categories, folders & search",
        detail: "Organize academic, identity, financial, and career files with fast search, sorting, and filtering.",
      },
      {
        title: "Expiry & deadline reminders",
        detail: "Tracks important validity dates so critical student documents are renewed on time.",
      },
      {
        title: "Private previews, downloads & backup",
        detail: "Preview files directly, download when needed, and maintain backup/recovery snapshots with activity history.",
      },
    ],
    tech: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL", "Hibernate/JPA"],
    github: "https://github.com/viru015/DocBack",
    image: "/projects/docback.png",
    imageAlt: "DocBack student document vault web application preview",
    screenshots: [
      {
        src: "/projects/docback.png",
        alt: "DocBack student document vault interface",
        caption: "DocBack student document vault overview with categories and deadline alerts.",
      },
    ],
  },
  {
    id: "civicfix",
    name: "CivicFix",
    category: "Civic Technology",
    subcategory: "Full-Stack Web Application",
    description:
      "A civic complaint-management platform designed to make reporting and tracking local civic issues easier. Developed for the HackOUTR hackathon.",
    problem:
      "Reporting local civic issues like damaged roads, waste, or water problems can be slow, language-barriered, and difficult to track from submission to repair.",
    purpose:
      "To give citizens an accessible multilingual reporting flow with location/photo evidence and transparent resolution tracking.",
    whyBuilt:
      "Developed during the HackOUTR hackathon to connect citizen reporting, AI-assisted classification, mapping, and administrative triage.",
    architecture: {
      frontend:
        "React and TypeScript interface featuring multilingual citizen submission forms, voice input (Odia, Hindi, English), GPS capture, OpenStreetMap views, and admin triage.",
      backend:
        "Supabase integration and backend APIs managing issue lifecycle tracking, community confirmations, and resolution verification.",
      database:
        "Supabase / PostgreSQL storing structured reports, geolocation coordinates, and uploaded photo evidence.",
      ai:
        "AI-assisted complaint classification helping categorize submitted civic issues during triage.",
    },
    features: [
      {
        title: "Multilingual citizen & voice submissions",
        detail: "Supports reporting via text or voice input in Odia, Hindi, and English.",
      },
      {
        title: "GPS capture, photos & OpenStreetMap",
        detail: "Attaches photo evidence and exact GPS coordinates visualized on OpenStreetMap.",
      },
      {
        title: "Tracking, confirmation & admin dashboard",
        detail: "Citizens track progress and verify resolutions while administrators triage incoming complaints.",
      },
    ],
    tech: ["React", "TypeScript", "Supabase", "OpenStreetMap", "AI integration"],
    github: "https://github.com/adarsh0044321/CivicFix",
    image: "/projects/civicfix.png",
    imageAlt: "CivicFix citizen resident dashboard preview",
    screenshots: [
      {
        src: "/projects/civicfix.png",
        alt: "CivicFix citizen dashboard",
        caption: "Citizen resident dashboard tracking submitted local civic issues.",
      },
      {
        src: "/projects/civicfix-admin.png",
        alt: "CivicFix municipal command and triage dashboard",
        caption: "Administrative command dashboard for triaging and monitoring reports.",
      },
    ],
  },
];

export interface HackathonPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface HackathonEvent {
  id: string;
  name: string;
  role: string;
  organizer: string | null;
  date?: string;
  location?: string;
  team?: string;
  achievement?: string;
  associatedProjectId: string | null;
  associationLabel: string | null;
  shortDescription: string;
  participatedIn: string;
  contribution: string;
  technologies: string[];
  certificateImage?: string;
  certificateFile?: string;
  certificateAlt?: string;
  photos?: HackathonPhoto[];
  mediaNote: string;
}

export const hackathonEvents: HackathonEvent[] = [
  {
    id: "hackoutr",
    name: "HACKFEST 2026 — HackOUTR",
    role: "Participant · Software Hackathon",
    organizer: "Technical Society (TechSoc), Odisha University of Technology and Research (OUTR)",
    date: "2026",
    location: "OUTR, Bhubaneswar",
    team: "GIT PUSH PRAY",
    associatedProjectId: "civicfix",
    associationLabel: "Project: CivicFix",
    shortDescription:
      "Competed with Team GIT PUSH PRAY building CivicFix — a civic complaint-management platform with multilingual voice input (Odia, Hindi, English), photo evidence, GPS location, OpenStreetMap integration, and AI-assisted classification.",
    participatedIn:
      "Participated in the Software Hackathon during HACKFEST 2026 organized by the Technical Society (TechSoc) at Odisha University of Technology and Research (OUTR), Bhubaneswar, as part of Team GIT PUSH PRAY.",
    contribution:
      "Contributed to building the CivicFix platform covering multilingual submissions, voice input (Odia, Hindi, English), photo evidence, GPS location capture, OpenStreetMap mapping, and AI-assisted classification.",
    technologies: ["React", "TypeScript", "Supabase", "OpenStreetMap", "AI integration"],
    certificateImage: "/certificates/hackfest-2026-hackoutr.webp",
    certificateFile: "/certificates/hackfest-2026-hackoutr.webp",
    certificateAlt: "HACKFEST 2026 Software Hackathon Certificate of Participation — Ashirvad Kumar Singh, Team GIT PUSH PRAY",
    photos: [
      {
        src: "/hackathons/hackoutr-1.webp",
        alt: "Team GIT PUSH PRAY working at HACKFEST 2026 HackOUTR",
        caption: "Collaborating with Team GIT PUSH PRAY on CivicFix at HACKFEST 2026.",
      },
      {
        src: "/hackathons/hackoutr-2.webp",
        alt: "HackOUTR hackathon hall session",
        caption: "Discussing architecture and implementation during the hackathon floor session.",
      },
      {
        src: "/hackathons/hackoutr-3.webp",
        alt: "Team reviewing CivicFix demo during HackOUTR",
        caption: "Reviewing and testing the CivicFix prototype together at OUTR.",
      },
    ],
    mediaNote: "Certificate of Participation and event photographs from HACKFEST 2026 (OUTR) are attached.",
  },
  {
    id: "adaptics-open-innovation",
    name: "Adaptics Open Innovation Hackathon",
    role: "Participant",
    organizer: "Adaptics & Makers Need More (MnM) · via Unstop",
    date: "20 – 22 December 2026",
    associatedProjectId: null,
    associationLabel: null,
    shortDescription:
      "Participated in the Adaptics Open Innovation Hackathon exploring how to build, customise, and release AI models.",
    participatedIn:
      "Participated in the Adaptics Open Innovation Hackathon presented by Makers Need More (MnM) in partnership with Adaption, .xyz, .cv, and Unstop from 20–22 December 2026.",
    contribution:
      "Explored workflows for building, customising, and releasing AI models while rapidly prototyping practical AI ideas.",
    technologies: ["AI Models", "AI Customisation", "Applied AI"],
    certificateImage: "/certificates/adaptics-open-innovation.webp",
    certificateFile: "/certificates/adaptics-open-innovation.webp",
    certificateAlt: "Adaptics Open Innovation Hackathon Certificate of Participation — Ashirvad Kumar Singh",
    mediaNote: "Verified Certificate of Participation (20–22 December 2026) attached.",
  },
  {
    id: "hackerrank-orchestrate",
    name: "HackerRank Orchestrate",
    role: "Achievement · AI Agent Challenge",
    organizer: "HackerRank",
    date: "December 2026",
    achievement: "Final Rank #2628 / 4,459",
    associatedProjectId: null,
    associationLabel: "Rank #2628 / 4,459",
    shortDescription:
      "Built and deployed an AI agent in the December 2026 edition of HackerRank's Orchestrate, finishing at rank #2628 out of 4,459 participants.",
    participatedIn:
      "Participated in the December 2026 edition of HackerRank's Orchestrate focused on building and deploying an AI agent.",
    contribution:
      "Designed, built, and deployed a working AI agent evaluated on HackerRank, earning a verified final rank of #2628 out of 4,459 participants.",
    technologies: ["AI Agents", "Deployment", "Problem-Solving"],
    certificateImage: "/certificates/hackerrank-orchestrate.webp",
    certificateFile: "/certificates/hackerrank-orchestrate.webp",
    certificateAlt: "HackerRank Orchestrate Certificate of Achievement — Final Rank #2628 / 4,459",
    mediaNote: "Verified HackerRank Certificate of Achievement attached.",
  },
  {
    id: "echo-engineers",
    name: "ECHO ENGINEERS Challenge",
    role: "Participant",
    organizer: "ECHO ENGINEERS · Powered by Unstop",
    date: "17 – 23 December 2026",
    team: "ashirvadsingh015",
    associatedProjectId: null,
    associationLabel: null,
    shortDescription:
      "Participated in the Submission round organized by ECHO ENGINEERS through Unstop as Team ashirvadsingh015.",
    participatedIn:
      "Participated in the Submission through Unstop event organized by ECHO ENGINEERS between 17 December and 23 December 2026, representing Siksha 'O' Anusandhan (SOA) University, Odisha as Team ashirvadsingh015.",
    contribution:
      "Prepared and submitted the project entry for evaluation through the Unstop platform.",
    technologies: ["Software Development", "Solution Design", "Rapid Prototyping"],
    certificateImage: "/certificates/echo-engineers.webp",
    certificateFile: "/certificates/echo-engineers.pdf",
    certificateAlt: "ECHO ENGINEERS Certificate of Participation — Ashirvad Kumar Singh",
    mediaNote: "Verified Certificate of Participation (PDF) attached.",
  },
  {
    id: "ideate-sr",
    name: "IDEATE SENIOR — NIRMAN 6.0",
    role: "Participant",
    organizer: "Silicon Innovation and Promotion Cell (SIPC), Silicon University",
    date: "27 – 29 November 2026",
    location: "Silicon University, Odisha",
    associatedProjectId: null,
    associationLabel: null,
    shortDescription:
      "Participated in IDEATE SENIOR held as part of NIRMAN 6.0 at Silicon University, Odisha, focused on innovative software and engineering ideas.",
    participatedIn:
      "Participated in IDEATE SENIOR during NIRMAN 6.0, organized by the Silicon Innovation and Promotion Cell (SIPC) at Silicon University, Odisha from 27th–29th November 2026.",
    contribution:
      "Developed and presented structured software solution concepts addressing practical user needs.",
    technologies: ["Software Design", "Ideation", "Problem-Solving"],
    certificateImage: "/certificates/ideate-senior-nirman-6.webp",
    certificateFile: "/certificates/ideate-senior-nirman-6.pdf",
    certificateAlt: "IDEATE SENIOR NIRMAN 6.0 eCertificate — Silicon University, Odisha",
    mediaNote: "Verified eCertificate (PDF) from Silicon University attached.",
  },
  {
    id: "dsa-war-2026",
    name: "DSA WAR 2026",
    role: "Achievement · Coding Competition",
    organizer: "DEVENGERS · via Unstop",
    date: "2026",
    achievement: "Certificate of Achievement · DSA Round",
    associatedProjectId: null,
    associationLabel: null,
    shortDescription:
      "Recognized with a Certificate of Achievement for performance in the DSA Round of DSA WAR 2026 organized by DEVENGERS.",
    participatedIn:
      "Competed in DSA WAR 2026 organized by DEVENGERS on Unstop, demonstrating algorithmic thinking in the DSA Round.",
    contribution:
      "Solved timed data structures and algorithms problems, earning recognition for excellence and problem-solving skills.",
    technologies: ["Data Structures", "Algorithms", "Problem-Solving"],
    certificateImage: "/certificates/dsa-war-2026.webp",
    certificateFile: "/certificates/dsa-war-2026.pdf",
    certificateAlt: "DSA WAR 2026 Certificate of Achievement — DEVENGERS",
    mediaNote: "Verified Certificate of Achievement (PDF) attached.",
  },
  {
    id: "ieee-techtonic",
    name: "IEEE Techtonic",
    role: "Participant",
    organizer: "IEEE SOA Student Branch & IEEE SOA Computer Society Chapter",
    date: "16 October 2026",
    location: "ITER, Siksha 'O' Anusandhan",
    associatedProjectId: null,
    associationLabel: null,
    shortDescription:
      "Participated in IEEE Techtonic — a five-round challenge of decoding, logic, technical problem-solving, and quick thinking at ITER.",
    participatedIn:
      "Participated in IEEE Techtonic, a five-round challenge organized by the IEEE SOA Student Branch and IEEE SOA Computer Society Student Branch Chapter on 16th October 2026 at ITER, Siksha 'O' Anusandhan.",
    contribution:
      "Competed across decoding, logic, technical problem-solving, and quick-thinking challenge rounds.",
    technologies: ["Logic", "Decoding", "Technical Problem-Solving"],
    certificateImage: "/certificates/ieee-techtonic.webp",
    certificateFile: "/certificates/ieee-techtonic.webp",
    certificateAlt: "IEEE Techtonic Certificate of Participation — Ashirvad Kumar Singh",
    mediaNote: "Verified Certificate of Participation (16 October 2026) attached.",
  },
  {
    id: "urja-gtbit",
    name: "URJA",
    role: "Participant",
    organizer: "Guru Tegh Bahadur Institute of Technology (GTBIT), New Delhi · via Unstop",
    date: "2026",
    location: "GTBIT, New Delhi",
    associatedProjectId: null,
    associationLabel: null,
    shortDescription:
      "Participated in URJA — Understanding, Responsibility, Judgement and Action, organized by GTBIT, New Delhi via Unstop.",
    participatedIn:
      "Represented Siksha 'O' Anusandhan (SOA) University, Odisha in URJA – Understanding, Responsibility, Judgement and Action organized by Guru Tegh Bahadur Institute of Technology (GTBIT), New Delhi.",
    contribution:
      "Engaged in analytical judgement and structured problem-solving rounds.",
    technologies: ["Analytical Thinking", "Decision-Making"],
    certificateImage: "/certificates/urja-gtbit.webp",
    certificateFile: "/certificates/urja-gtbit.pdf",
    certificateAlt: "URJA Certificate of Participation — GTBIT, New Delhi",
    mediaNote: "Verified Certificate of Participation (PDF) attached.",
  },
  {
    id: "odisha-ai-hackathon",
    name: "Odisha AI Hackathon",
    role: "Participant",
    organizer: null,
    associatedProjectId: null,
    associationLabel: null,
    shortDescription:
      "Participated in the Odisha AI Hackathon, exploring AI-powered applications and practical problem-solving.",
    participatedIn:
      "Participated in the Odisha AI Hackathon focused on practical problem-solving with AI-powered software.",
    contribution:
      "Explored applied AI workflows, rapid prototyping, and problem-solving approaches in a hackathon setting.",
    technologies: ["AI-powered applications", "Software development"],
    mediaNote: "No event photos or certificates are attached for this entry.",
  },
];

export type CertificateCategory = "Hackathons" | "Competitions" | "Events & Sessions";
export type CertificateType = "Achievement" | "Participation";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  recipient: string;
  type: CertificateType;
  category: CertificateCategory;
  highlight?: string;
  description: string;
  previewImage: string;
  fileUrl: string;
  fileFormat: "PDF" | "Image";
  downloadName: string;
}

export const certificatesData: CertificateItem[] = [
  {
    id: "hackerrank-orchestrate",
    title: "HackerRank Orchestrate",
    issuer: "HackerRank",
    date: "December 2026",
    recipient: "Ashirvad Singh",
    type: "Achievement",
    category: "Competitions",
    highlight: "Final Rank #2628 / 4,459",
    description:
      "Awarded for participating in the December 2026 edition of HackerRank's Orchestrate by building and deploying an AI agent, verified by HackerRank with a final rank of #2628 out of 4,459 participants.",
    previewImage: "/certificates/hackerrank-orchestrate.webp",
    fileUrl: "/certificates/hackerrank-orchestrate.webp",
    fileFormat: "Image",
    downloadName: "Ashirvad-Singh-HackerRank-Orchestrate.webp",
  },
  {
    id: "dsa-war-2026",
    title: "DSA WAR 2026",
    issuer: "DEVENGERS · via Unstop",
    date: "2026",
    recipient: "Ashirvad Kumar Singh",
    type: "Achievement",
    category: "Competitions",
    highlight: "DSA Round Performance",
    description:
      "Certificate of Achievement presented for outstanding performance in DSA WAR 2026 and strong performance in the DSA Round, recognizing dedication and problem-solving skills.",
    previewImage: "/certificates/dsa-war-2026.webp",
    fileUrl: "/certificates/dsa-war-2026.pdf",
    fileFormat: "PDF",
    downloadName: "Ashirvad-Kumar-Singh-DSA-WAR-2026.pdf",
  },
  {
    id: "hackfest-2026-hackoutr",
    title: "HACKFEST 2026 — Software Hackathon",
    issuer: "Technical Society (TechSoc), OUTR, Bhubaneswar",
    date: "2026",
    recipient: "Ashirvad Kumar Singh",
    type: "Participation",
    category: "Hackathons",
    highlight: "Team: GIT PUSH PRAY",
    description:
      "Certificate of Participation for competing in the Software Hackathon during HACKFEST 2026 (HackOUTR) organized by the Technical Society at Odisha University of Technology and Research, Bhubaneswar, building CivicFix.",
    previewImage: "/certificates/hackfest-2026-hackoutr.webp",
    fileUrl: "/certificates/hackfest-2026-hackoutr.webp",
    fileFormat: "Image",
    downloadName: "Ashirvad-Kumar-Singh-HACKFEST-2026-HackOUTR.webp",
  },
  {
    id: "adaptics-open-innovation",
    title: "Adaptics Open Innovation Hackathon",
    issuer: "Adaptics & Makers Need More (MnM) · via Unstop",
    date: "20 – 22 December 2026",
    recipient: "Ashirvad Kumar Singh",
    type: "Participation",
    category: "Hackathons",
    description:
      "Certificate of Participation for exploring how to build, customise, and release AI models during the Adaptics Open Innovation Hackathon presented by Makers Need More.",
    previewImage: "/certificates/adaptics-open-innovation.webp",
    fileUrl: "/certificates/adaptics-open-innovation.webp",
    fileFormat: "Image",
    downloadName: "Ashirvad-Kumar-Singh-Adaptics-Hackathon.webp",
  },
  {
    id: "echo-engineers",
    title: "ECHO ENGINEERS — Submission Round",
    issuer: "ECHO ENGINEERS · Powered by Unstop",
    date: "17 – 23 December 2026",
    recipient: "Ashirvad Kumar Singh",
    type: "Participation",
    category: "Hackathons",
    highlight: "Team: ashirvadsingh015",
    description:
      "Certificate of Participation from ECHO ENGINEERS powered by Unstop for representing Siksha 'O' Anusandhan (SOA) University, Odisha as Team ashirvadsingh015.",
    previewImage: "/certificates/echo-engineers.webp",
    fileUrl: "/certificates/echo-engineers.pdf",
    fileFormat: "PDF",
    downloadName: "Ashirvad-Kumar-Singh-ECHO-ENGINEERS.pdf",
  },
  {
    id: "ideate-senior-nirman-6",
    title: "IDEATE SENIOR — NIRMAN 6.0",
    issuer: "SIPC, Silicon University, Odisha",
    date: "27 – 29 November 2026",
    recipient: "Ashirvad Kumar Singh",
    type: "Participation",
    category: "Events & Sessions",
    description:
      "eCertificate of Participation in IDEATE SENIOR held as part of NIRMAN 6.0, organized by the Silicon Innovation and Promotion Cell at Silicon University, Odisha.",
    previewImage: "/certificates/ideate-senior-nirman-6.webp",
    fileUrl: "/certificates/ideate-senior-nirman-6.pdf",
    fileFormat: "PDF",
    downloadName: "Ashirvad-Kumar-Singh-IDEATE-SENIOR-NIRMAN-6.pdf",
  },
  {
    id: "urja-gtbit",
    title: "URJA — Judgement & Action",
    issuer: "GTBIT, New Delhi · via Unstop",
    date: "2026",
    recipient: "Ashirvad Kumar Singh",
    type: "Participation",
    category: "Competitions",
    description:
      "Certificate of Participation for representing Siksha 'O' Anusandhan (SOA) University, Odisha in URJA – Understanding, Responsibility, Judgement and Action organized by Guru Tegh Bahadur Institute of Technology (GTBIT), New Delhi.",
    previewImage: "/certificates/urja-gtbit.webp",
    fileUrl: "/certificates/urja-gtbit.pdf",
    fileFormat: "PDF",
    downloadName: "Ashirvad-Kumar-Singh-URJA-GTBIT.pdf",
  },
  {
    id: "ieee-techtonic",
    title: "IEEE Techtonic",
    issuer: "IEEE SOA Student Branch & CS Chapter",
    date: "16 October 2026",
    recipient: "Ashirvad Kumar Singh",
    type: "Participation",
    category: "Events & Sessions",
    highlight: "5-Round Tech Challenge",
    description:
      "Certificate of Participation for competing in IEEE Techtonic, a five-round challenge of decoding, logic, technical problem-solving, and quick thinking at ITER, Siksha 'O' Anusandhan.",
    previewImage: "/certificates/ieee-techtonic.webp",
    fileUrl: "/certificates/ieee-techtonic.webp",
    fileFormat: "Image",
    downloadName: "Ashirvad-Kumar-Singh-IEEE-Techtonic.webp",
  },
  {
    id: "codex-elevate",
    title: "ELEVATE – The Age of Super Intelligence",
    issuer: "CODEX, ITER, Siksha 'O' Anusandhan",
    date: "9 October 2026",
    recipient: "Ashirvad Kumar Singh",
    type: "Participation",
    category: "Events & Sessions",
    highlight: "Guest Session · Mr. Biswajeet Parija",
    description:
      "Certificate of Participation for attending ELEVATE – The Age of Super Intelligence conducted by CODEX at ITER, featuring a guest session by Mr. Biswajeet Parija (Senior Manager, MSD and Co-founder, CODEX).",
    previewImage: "/certificates/codex-elevate.webp",
    fileUrl: "/certificates/codex-elevate.webp",
    fileFormat: "Image",
    downloadName: "Ashirvad-Kumar-Singh-CODEX-ELEVATE.webp",
  },
];

export interface LearningTopic {
  id: string;
  title: string;
  description: string;
  involves: string;
  relevance: string;
  technologies: string[];
  projects: string[];
  currentFocus: string;
}

export const learningTopics: LearningTopic[] = [
  {
    id: "java-fundamentals",
    title: "Java & Programming Fundamentals",
    description: "Strengthening core programming concepts and object-oriented design.",
    involves:
      "Object-oriented design, collections, data structures, exception handling, and writing clear, modular Java code.",
    relevance:
      "Forms the core language foundation behind my backend work with Spring Boot and structured problem-solving.",
    technologies: ["Java"],
    projects: ["Elyqor", "DocBack"],
    currentFocus: "Active primary study area alongside Spring Boot.",
  },
  {
    id: "full-stack",
    title: "Full-Stack Development",
    description: "Building end-to-end web applications with Spring Boot, React, and PostgreSQL.",
    involves:
      "Designing REST APIs, connecting relational PostgreSQL databases, handling authentication, and building typed React + TypeScript interfaces.",
    relevance:
      "Enables taking product ideas from schema and backend logic all the way to a responsive deployed user experience.",
    technologies: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "Supabase"],
    projects: ["Elyqor", "DocBack", "CivicFix"],
    currentFocus: "Expanding Spring Boot API design and production deployment patterns.",
  },
  {
    id: "android-dev",
    title: "Android Development",
    description: "Creating native Android experiences with Kotlin and Jetpack Compose.",
    involves:
      "Declarative UI state with Jetpack Compose, Kotlin app logic, scheduled focus sessions, and persisting restrictions across device restarts.",
    relevance:
      "Broadens my engineering beyond web browsers into native mobile utilities people interact with daily.",
    technologies: ["Kotlin", "Jetpack Compose", "Android"],
    projects: ["DigKey"],
    currentFocus: "Applied through building DigKey's focus controls and dashboard.",
  },
  {
    id: "ai-apps",
    title: "AI-Powered Applications",
    description: "Exploring AI integration for practical, user-focused products.",
    involves:
      "Integrating conversational voice models (Gemini Live API), structured answer evaluation (NVIDIA AI), and complaint classification into real workflows.",
    relevance:
      "Helps build interactive software where AI supports realistic practice or faster triage rather than novelty alone.",
    technologies: ["Gemini Live API", "NVIDIA AI", "Python", "FastAPI"],
    projects: ["Elyqor", "CivicFix"],
    currentFocus: "Combining reliable server-side orchestration with responsive UI feedback.",
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    description: "Practicing clean code, testing, and real-world problem-solving.",
    involves:
      "Modular component architecture, Git version control, input validation, privacy boundaries, and verifying full-stack behavior.",
    relevance:
      "Turns prototypes into maintainable applications that stay readable and dependable as features grow.",
    technologies: ["Git", "GitHub", "TypeScript"],
    projects: ["Elyqor", "DigKey", "DocBack", "CivicFix"],
    currentFocus: "Ongoing habit across every portfolio and hackathon build.",
  },
];

export type MilestoneProjectId = "elyqor" | "digkey" | "docback" | "civicfix";

export interface MilestoneItem {
  id: string;
  projectId: MilestoneProjectId;
  projectName: string;
  stage: string;
  title: string;
  summary: string;
  whatWasBuilt: string;
  challenge: string;
  approach: string;
  technologies: string[];
  learned: string;
  links?: {
    liveUrl?: string;
    github?: string;
  };
}

export const projectMilestones: MilestoneItem[] = [
  {
    id: "elyqor-architecture",
    projectId: "elyqor",
    projectName: "Elyqor",
    stage: "Architecture & Planning",
    title: "Multi-Service Architecture & PostgreSQL Schema Design",
    summary:
      "Separated the interactive React/TypeScript frontend, Java 21 Spring Boot REST & WebSocket API, and Python FastAPI AI service over Flyway-managed Neon PostgreSQL.",
    whatWasBuilt:
      "Core multi-service architecture uniting a Vite + React frontend, Java 21 Spring Boot API gateway/voice relay, Python FastAPI AI evaluation microservice, and versioned Flyway migrations (V1–V4) on Neon PostgreSQL.",
    challenge:
      "Keeping AI provider credentials strictly server-side and separating stateful WebSocket voice streaming from structured relational persistence and evaluation logic.",
    approach:
      "Isolated AI orchestration inside a dedicated Python FastAPI service reachable only from the Spring Boot backend via an internal key, while Spring Boot handles user ownership, JWT auth, and Flyway-migrated PostgreSQL tables.",
    technologies: ["Java", "Spring Boot", "Python", "FastAPI", "Neon PostgreSQL", "React", "TypeScript"],
    learned:
      "Designing clear service boundaries early makes iterating on AI prompts and schemas independent from UI and auth security.",
    links: {
      liveUrl: "https://elyqor-frontend.onrender.com",
      github: "https://github.com/viru015/ELYQOR",
    },
  },
  {
    id: "elyqor-auth-voice",
    projectId: "elyqor",
    projectName: "Elyqor",
    stage: "AI Integration & Backend",
    title: "Real-Time Gemini Live Voice Studio, NVIDIA Evaluation & Auth",
    summary:
      "Built real-time spoken interviews via Gemini Live, structured scoring with NVIDIA AI, Google OAuth + JWT security, and privacy-first local camera preview.",
    whatWasBuilt:
      "Interactive live voice interview studio with AI interviewer orb and audio waveform feedback, NVIDIA AI question generation and 5-criteria evaluation, Google OAuth & password login, plus browser-local webcam preview.",
    challenge:
      "Delivering responsive spoken interviews and secure authentication without leaking provider secrets or transmitting private candidate video streams.",
    approach:
      "Paired stateless HMAC-SHA256 JWT validation and CORS/WebSocket origin checks in Spring Boot with server-side Gemini Live and NVIDIA AI calls, while keeping webcam access strictly inside browser getUserMedia.",
    technologies: ["Gemini Live API", "NVIDIA AI", "Spring Boot", "FastAPI", "React", "TypeScript"],
    learned:
      "Handling WebSocket origins, OAuth redirects, and browser-only media boundaries requires explicit contracts across backend and frontend.",
    links: {
      liveUrl: "https://elyqor-frontend.onrender.com",
      github: "https://github.com/viru015/ELYQOR",
    },
  },
  {
    id: "elyqor-deployment",
    projectId: "elyqor",
    projectName: "Elyqor",
    stage: "Deployment & Product Refinement",
    title: "Elyqor Rebrand, Production Render Deployment & Polish",
    summary:
      "Rebranded from MockMate to Elyqor, configured production Render deployment endpoints, synchronized AI orb states, and fixed OAuth back-forward cache behavior.",
    whatWasBuilt:
      "Production frontend and backend deployment on Render with environment-driven VITE_API_BASE / VITE_WS_BASE routing, synchronized AI orb indicators, unified loading states, and updated documentation.",
    challenge:
      "Ensuring smooth cold-start resilience, Actuator health checks, and clean browser navigation state after OAuth redirects in production.",
    approach:
      "Opened Actuator health endpoints for production readiness, handled browser bfcache restoration cleanly after OAuth sign-in, and aligned all UI labels and documentation under the Elyqor identity.",
    technologies: ["React", "TypeScript", "Spring Boot", "Neon PostgreSQL"],
    learned:
      "Production deployments surface real-world edge cases like browser bfcache and cross-origin WebSocket config that local dev environments rarely expose.",
    links: {
      liveUrl: "https://elyqor-frontend.onrender.com",
      github: "https://github.com/viru015/ELYQOR",
    },
  },
  {
    id: "digkey-architecture",
    projectId: "digkey",
    projectName: "DigKey",
    stage: "Problem Discovery & Implementation",
    title: "Self-Control Android Dashboard in Kotlin & Jetpack Compose",
    summary:
      "Designed a personal digital-wellbeing app focused on user self-control rather than external parental locks, featuring Highlights and Focus Controls.",
    whatWasBuilt:
      "Native Android interface built in Kotlin and Jetpack Compose for launching focus sessions, configuring app restrictions, and inspecting screen-time insights and session history.",
    challenge:
      "Creating an intuitive, friction-free interface that encourages intentional phone usage rather than feeling punitive.",
    approach:
      "Structured declarative Jetpack Compose screens around clear Highlights summaries and accessible Focus Controls with scheduled session toggles.",
    technologies: ["Kotlin", "Jetpack Compose", "Android"],
    learned:
      "Designing self-control tools benefits from transparent usage visibility paired with deliberate, predictable controls.",
    links: {
      github: "https://github.com/viru015/Diskey-Showcase",
    },
  },
  {
    id: "digkey-persistence",
    projectId: "digkey",
    projectName: "DigKey",
    stage: "Product Refinement",
    title: "Reboot-Persistent Focus Restrictions & Emergency Recovery",
    summary:
      "Implemented active and scheduled restriction persistence across device restarts along with safe emergency recovery bypass.",
    whatWasBuilt:
      "On-device persistence mechanisms ensuring focus blocks survive device reboots, paired with a structured emergency recovery flow when urgent device access is required.",
    challenge:
      "Mobile restrictions lose usefulness if a quick device restart clears active focus sessions, yet hard lockouts without recovery can trap users in emergencies.",
    approach:
      "Persisted focus schedules and active block state locally on-device across restarts while providing an intentional emergency recovery pathway.",
    technologies: ["Kotlin", "Android"],
    learned:
      "Reliability on Android depends on accounting for device lifecycle events and balancing strictness with safe recovery.",
    links: {
      github: "https://github.com/viru015/Diskey-Showcase",
    },
  },
  {
    id: "docback-backend",
    projectId: "docback",
    projectName: "DocBack",
    stage: "Backend Development",
    title: "Spring Boot, Hibernate/JPA & PostgreSQL Document Vault",
    summary:
      "Built the backend data model and REST API for organizing private student academic, identity, financial, and career documents.",
    whatWasBuilt:
      "Java Spring Boot API with Hibernate/JPA entities and PostgreSQL storage supporting student profiles, categories, folders, private storage, and activity history.",
    challenge:
      "Organizing diverse student document types with searchable metadata, expiry dates, and safe per-user isolation.",
    approach:
      "Modeled structured relational entities via Hibernate/JPA in PostgreSQL alongside dedicated folder/category organization and activity tracking.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Hibernate/JPA"],
    learned:
      "Clean relational modeling in JPA simplifies filtering, sorting, and deadline tracking as document collections grow.",
    links: {
      github: "https://github.com/viru015/DocBack",
    },
  },
  {
    id: "docback-frontend",
    projectId: "docback",
    projectName: "DocBack",
    stage: "Frontend Development",
    title: "Document Workspace, Previews, Expiry Alerts & Backup",
    summary:
      "Built the React and TypeScript workspace enabling inline document previews, search/filtering, deadline reminders, downloads, and backup/recovery.",
    whatWasBuilt:
      "Responsive React + TypeScript web interface with folder navigation, search and sorting controls, document previews, expiry alerts, and backup/recovery tools.",
    challenge:
      "Surfacing upcoming document deadlines and quick file previews without cluttering the day-to-day organization workspace.",
    approach:
      "Combined category-driven navigation with calm status indicators for expiry reminders and accessible preview/download actions.",
    technologies: ["React", "TypeScript", "Java", "Spring Boot"],
    learned:
      "Everyday utility apps feel trustworthy when navigation, search, and recovery flows remain calm and predictable.",
    links: {
      github: "https://github.com/viru015/DocBack",
    },
  },
  {
    id: "civicfix-architecture",
    projectId: "civicfix",
    projectName: "CivicFix",
    stage: "Problem Discovery & Architecture",
    title: "Multi-Role Civic Grievance Platform at HackOUTR",
    summary:
      "Designed the UI/UX and system architecture connecting citizen issue reporting, GPS/OpenStreetMap routing, AI-assisted classification, and admin triage.",
    whatWasBuilt:
      "End-to-end complaint lifecycle architecture spanning citizen reporting, spatial GPS mapping with OpenStreetMap, AI-assisted classification, and an administrative dashboard.",
    challenge:
      "Traditional civic reporting workflows lack transparent tracking and create friction for citizens trying to describe local infrastructure defects.",
    approach:
      "Mapped a structured role-separated workflow covering citizen submissions, map-backed location capture, community confirmation, and resolution verification.",
    technologies: ["React", "TypeScript", "Supabase", "OpenStreetMap"],
    learned:
      "Hackathon builds benefit enormously from locking down clear actor workflows (citizen vs administrator) before coding screens.",
    links: {
      github: "https://github.com/adarsh0044321/CivicFix",
    },
  },
  {
    id: "civicfix-multilingual",
    projectId: "civicfix",
    projectName: "CivicFix",
    stage: "AI Integration & Frontend",
    title: "Multilingual Voice Input & Verification Workflows",
    summary:
      "Integrated voice input in Odia, Hindi, and English alongside photo evidence, complaint tracking, and community resolution verification.",
    whatWasBuilt:
      "Accessible citizen reporting supporting Odia, Hindi, and English voice input, photo evidence upload, AI-assisted classification, and post-repair confirmation.",
    challenge:
      "Typed-only forms exclude citizens more comfortable speaking regional languages when reporting urgent local issues.",
    approach:
      "Added multilingual voice input paired with GPS coordinates and photo evidence so reports remain fast to submit and verifiable on completion.",
    technologies: ["React", "TypeScript", "AI integration", "OpenStreetMap", "Supabase"],
    learned:
      "Combining voice input, geolocation, and visual proof makes civic tools dramatically more practical in regional contexts.",
    links: {
      github: "https://github.com/adarsh0044321/CivicFix",
    },
  },
];

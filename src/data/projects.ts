export interface Project {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  repo: string;
  live?: string;
  caseStudy?: string;
  flagship?: boolean;
  /** Longer intro shown in the detail modal. */
  overview?: string;
  /** Architecture / how-it-works bullets. */
  architecture?: string[];
  /** Notable features. */
  features?: string[];
}

const gh = (repo: string) => `https://github.com/dexterrxx31/${repo}`;

export const featuredProjects: Project[] = [
  {
    name: "showrunner",
    tagline: "Deterministic HLS playout with AI-assisted scheduling",
    description:
      "Turns a media library into a 24/7 HLS channel. FFmpeg segments assets at ingest, and a stateless origin derives each playlist from the channel schedule and wall clock so replicas agree on what is on air.",
    tech: [
      "Python",
      "Go",
      "FastAPI",
      "ffmpeg",
      "HLS",
      "Claude API",
      "Celery",
      "S3 / MinIO",
      "Docker",
    ],
    repo: gh("showrunner"),
    caseStudy: "showrunner/",
    flagship: true,
    overview:
      "A linear channel has to agree on what's on air after a restart or when requests reach different replicas. showrunner normalizes media once at ingest and derives the playlist from the clock and a validated schedule.",
    architecture: [
      "The Python control plane validates schedules and compiles a cycle snapshot. The Go origin can serve playlists from that snapshot on the request path.",
      "The epoch, catalog, schedule, and wall clock determine each playlist. Replicas with the same inputs return byte-identical manifests.",
      "Claude proposes schedules through tool calls. Server-side validation checks overlaps, bounds, and filler before a schedule can go on air.",
      "Ingest runs in-process or through Celery. Segments are stored locally or in MinIO/S3 for delivery.",
    ],
    features: [
      "Live HLS playlist (sliding window) with on-air / up-next JSON",
      "AI schedule generation from a plain-English brief",
      "Multi-channel management with per-channel schedules",
      "XMLTV + JSON EPG (electronic programme guide)",
      "hls.js demo player with a live on-air bar and guide",
    ],
  },
  {
    name: "StreamVault",
    tagline: "Byte-range video playback with asynchronous processing",
    description:
      "A Spring Boot and Angular video platform. Uploads enter a background processing pipeline, and HTTP byte ranges let the player seek without fetching the entire video.",
    tech: [
      "Java",
      "Spring Boot 3.4",
      "Spring Security",
      "JWT",
      "Spring Data JPA",
      "Angular",
      "PostgreSQL",
      "FFmpeg",
      "Whisper",
      "Claude API",
    ],
    repo: gh("streamvault"),
    overview:
      "StreamVault separates upload, processing, and playback. Users can see processing status after upload and seek through ready videos using the browser's native player.",
    architecture: [
      "Spring Security protects video management routes. Spring Data JPA persists video records and processing state in PostgreSQL.",
      "A background pipeline moves uploads from PROCESSING to READY or FAILED. FFmpeg extracts duration, resolution, and a poster frame.",
      "The playback endpoint returns HTTP 206 for byte-range requests, supporting seeking in large files.",
      "When configured, whisper.cpp generates WebVTT captions and Claude suggests metadata, chapters, and summaries. The core pipeline also runs with those steps disabled.",
    ],
    features: [
      "Multipart uploads with progress and processing status",
      "Seekable playback and optional closed captions",
      "Reviewable AI metadata suggestions and chapter markers",
    ],
  },
  {
    name: "Daily Journal",
    tagline: "Markdown blog with $0/month deployment",
    description:
      "A Markdown blog with a glass-style UI, sanitized rendering, auto excerpts, reading time & slug generation, light/dark themes, CI/CD pipeline, SQLite/Turso storage. Live in production.",
    tech: [
      "Node.js",
      "Express 4",
      "EJS",
      "libSQL / Turso",
      "marked",
      "sanitize-html",
      "GitHub Actions",
      "Render",
    ],
    repo: gh("my-blog-app"),
    live: "https://daily-journal-aqhg.onrender.com/",
    overview:
      "A Markdown blog with a glass-style UI, built with Express, EJS and SQLite. Deployable for $0/month with no frontend framework or build step.",
    architecture: [
      "Server-rendered with Express 4 and EJS templates without a client application build step.",
      "libSQL (SQLite dialect): a local file in development, Turso's free tier in production.",
      "The Markdown pipeline uses marked and sanitize-html to strip scripts and javascript: URLs after parsing.",
      "Excerpts, reading time (~200 wpm) and slug URLs are generated automatically on save.",
      "CI/CD via GitHub Actions; deploys free on Render + Turso.",
    ],
    features: [
      "Markdown posts with headings, code blocks, images, links",
      "Featured-post spotlight with a magazine-style card",
      "Light / dark themes",
      "Admin authoring flow",
    ],
  },
  {
    name: "Knowledge Bank",
    tagline: "Interactive CS learning platform",
    description:
      "An interactive CS knowledge bank covering OS, DBMS, Networks, OOP, DSA, System Design, RAG & Kubernetes, with animated step-through visualizers (CPU scheduling, TCP handshake, sorting, BFS/DFS), clickable SVG diagrams, runnable code, and self-check quizzes. Zero dependencies, no build step.",
    tech: ["JavaScript", "SVG", "Canvas", "localStorage", "GitHub Pages"],
    repo: gh("knowledgeBank"),
    live: "https://dexterrxx31.github.io/knowledgeBank/",
    overview:
      "An interactive CS knowledge bank spanning OS, DBMS, Networks, OOP, DSA, System Design, RAG & Kubernetes. It mixes animated visualizers, clickable diagrams, runnable code and quizzes. Zero dependencies, no build step.",
    architecture: [
      "Plain HTML, CSS and JavaScript served as static files on GitHub Pages, with no framework or build step.",
      "Animated step-through visualizers with play / pause / step / speed controls (CPU scheduling, TCP handshake, sorting, BFS/DFS).",
      "Clickable SVG diagrams for process states, OSI model, B+ trees, UML inheritance.",
      "In-page runnable JavaScript snippets and self-check quizzes.",
      "Progress (topics read + quiz scores) persisted in localStorage.",
    ],
    features: [
      "7 tracks: CS fundamentals, DSA, LLD, HLD, RAG, Kubernetes, Java/Spring/Python",
      "Interactive visualizers & clickable diagrams",
      "Editable, runnable code snippets",
      "Quizzes with saved best scores",
    ],
  },
  {
    name: "Tasks",
    tagline: "Installable offline-first PWA to-do app",
    description:
      "An installable to-do app written in plain JavaScript that works offline, drag-to-reorder with mouse & touch, smart due-date labels, aurora glassmorphism UI, safe-area aware on iPhone, and fully accessible with reduced-motion support.",
    tech: ["PWA", "Vanilla JS", "Service Worker", "localStorage", "CSS"],
    repo: gh("TodoTask"),
    live: "https://dexterrxx31.github.io/TodoTask/",
    overview:
      "An installable to-do app written in plain JavaScript. It works offline as a PWA, supports drag-to-reorder, smart due dates, and an aurora glassmorphism UI, with zero frameworks and no build step.",
    architecture: [
      "Plain HTML, CSS and JavaScript with no framework or build step.",
      "Installable PWA backed by a service worker for offline use; add-to-home-screen on iOS & Android.",
      "All state persisted in localStorage.",
      "Drag-to-reorder with both mouse & touch; safe-area aware on iPhone; respects reduced-motion.",
    ],
    features: [
      "Offline-first, installable PWA",
      "Drag-to-reorder (mouse + touch)",
      "Smart due-date labels + overdue highlighting",
      "Light / dark themes, fully accessible",
    ],
  },
];

export const honorableMentions: { name: string; blurb: string; repo: string }[] = [
  {
    name: "weather-app",
    blurb: "Weather app using OpenWeather API + Node.js",
    repo: gh("weather-app"),
  },
  {
    name: "DeepLearning_PyTorch",
    blurb: "Deep learning projects in PyTorch",
    repo: gh("DeepLearning_PyTorch"),
  },
  {
    name: "e-yantra",
    blurb: "IIT-Bombay e-Yantra robotics competition",
    repo: gh("e-yantra"),
  },
  {
    name: "DataStructuresAlgorithms",
    blurb: "DSA implementations & problem solutions in C++",
    repo: gh("DataStructuresAlgorithms"),
  },
  {
    name: "Machine-Learning",
    blurb: "ML algorithms with scikit-learn notebooks",
    repo: gh("Machine-Learning"),
  },
];

export const githubProfile = "https://github.com/dexterrxx31";
export const linkedinProfile = "https://www.linkedin.com/in/riyanahmad";
export const email = "riyanahmad99@gmail.com";

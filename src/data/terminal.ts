import { featuredProjects, honorableMentions, githubProfile, linkedinProfile, email } from "./projects";
import { experience, education } from "./experience";
import { skillGroups } from "./skills";
import { hobbies } from "./hobbies";
import { photos } from "./photos";

const [latestRole] = experience;

export interface CommandResult {
  lines: string[];
  /** Special side effects the Terminal component intercepts. */
  action?: "clear" | "resume";
}

const COMMANDS = [
  "help",
  "whoami",
  "ls",
  "cat about.md",
  "skills",
  "projects",
  "experience",
  "hobbies",
  "photography",
  "neofetch",
  "curl /api/about",
  "uptime",
  "resume",
  "social",
  "clear",
  "echo",
  "sudo",
] as const;

const HELP: string[] = [
  "Available commands:",
  "",
  "  help              show this list",
  "  whoami            who am i",
  "  ls                list sections",
  "  cat about.md      read my bio",
  "  skills            tech stack",
  "  projects          featured work",
  "  experience        work history",
  "  hobbies           what i do off the clock",
  "  photography       my photo gallery",
  "  neofetch          system info card",
  "  curl /api/about   fetch profile as JSON",
  "  uptime            fun stats",
  "  resume            download my resume (pdf)",
  "  social            links",
  "  clear             clear the screen",
  "",
  "  tip: use ↑ / ↓ for history",
];

const NEOFETCH: string[] = [
  "        _nnnn_          riyan@portfolio",
  "       dGGGGMMb         ----------------",
  "      @p~qp~~qMb        OS: riyan-os (backend edition)",
  `      M|@||@) M|        Experience: ${latestRole.company}`,
  "      @,----.JM|        Focus: Backend and distributed systems",
  "     JS^\\__/  qKL       Shell: bash + fastapi",
  "    dZP        qKRb     Cloud: AWS (Lambda·S3·EC2·DynamoDB)",
  "   dZP          qKKb    Lang: Python · Java · C++ · TS",
  "  fZP            SMMb   DB: MariaDB · DynamoDB",
  "  HZM            MMMM   Uptime: 3+ years",
  "  FqM            MMMM   ",
  "__| \".        |\\dS\"qML  ████ ████ ████ ████ ████",
  "|    `.       | `' \\Zq  ",
];

function jsonProfile(): string[] {
  const obj = {
    name: "Riyan Ahmad",
    role: latestRole.role,
    company: latestRole.company,
    employment_period: latestRole.period,
    location: "India",
    focus: ["backend", "distributed systems", "broadcast/media"],
    stack: {
      languages: ["Python", "Java", "Go", "TypeScript", "SQL"],
      cloud: ["AWS Lambda", "S3", "EC2", "DynamoDB", "Step Functions"],
      frameworks: ["Spring Boot", "Next.js", "React", "FastAPI", "Django"],
    },
    education: `${education.degree}, ${education.school} (${education.score})`,
    email,
    github: githubProfile,
    linkedin: linkedinProfile,
    open_to_work: true,
  };
  return ["HTTP/1.1 200 OK", "content-type: application/json", "", ...JSON.stringify(obj, null, 2).split("\n")];
}

export function runCommand(raw: string): CommandResult {
  const input = raw.trim();
  if (!input) return { lines: [] };
  const lower = input.toLowerCase();

  if (lower === "clear" || lower === "cls") return { lines: [], action: "clear" };
  if (lower === "help" || lower === "?") return { lines: HELP };
  if (lower === "whoami")
    return {
      lines: [
        "Riyan Ahmad, backend and cloud engineer.",
        "My work at Evertz spans multi-tenant APIs, broadcast workflows, and distributed job execution.",
      ],
    };
  if (lower === "ls" || lower === "ls -la")
    return {
      lines: [
        "drwxr-xr-x  about.md      experience/   projects/",
        "drwxr-xr-x  skills/       hobbies/      photography/",
        "-rwxr-xr-x  resume        contact.sh",
      ],
    };
  if (lower === "cat about.md")
    return {
      lines: [
        "# About",
        "I build and operate backend systems for media workflows.",
        "At Evertz, I owned a multi-tenant Python service and delivered Java",
        "WebSocket features for broadcast playout. I also built event-driven",
        "processing on AWS and distributed job coordination on Kubernetes.",
      ],
    };
  if (lower === "skills")
    return {
      lines: skillGroups.flatMap((g) => [`~/${g.title.toLowerCase().replace(/[^a-z]+/g, "-")}`, "  " + g.skills.join("  ·  "), ""]),
    };
  if (lower === "projects")
    return {
      lines: [
        ...featuredProjects.map((p) => `* ${p.name.padEnd(16)} ${p.tagline}`),
        "",
        "more: " + honorableMentions.map((m) => m.name).join(", "),
      ],
    };
  if (lower === "experience")
    return {
      lines: experience.flatMap((j) => [`${j.period}`, `  ${j.role} @ ${j.company}`, ""]),
    };
  if (lower === "hobbies")
    return { lines: hobbies.map((h) => `~/hobbies/${h.slug.padEnd(14)} ${h.blurb}`) };
  if (lower === "photography")
    return {
      lines: [`${photos.length} frames in ~/photography/`, "scroll down to the gallery to view them.", ...photos.map((p) => `  ${p.title}`)],
    };
  if (lower === "neofetch" || lower === "screenfetch") return { lines: NEOFETCH };
  if (lower === "curl /api/about" || lower === "curl /api/about.json" || lower === "wget /api/about")
    return { lines: jsonProfile() };
  if (lower === "uptime")
    return {
      lines: [
        "up 3+ years,  load average: 0.42, 0.58, 0.63",
        "12+ projects deployed · 600+ students mentored · 999+ coffees",
      ],
    };
  if (lower === "resume" || lower === "cat resume.pdf" || lower === "./resume")
    return { lines: ["Opening resume download on Google Drive."], action: "resume" };
  if (lower === "social" || lower === "links")
    return { lines: [`github:   ${githubProfile}`, `linkedin: ${linkedinProfile}`, `email:    ${email}`] };
  if (lower.startsWith("echo ")) return { lines: [input.slice(5)] };
  if (lower.startsWith("sudo"))
    return { lines: ["riyan is not in the sudoers file. This incident will be reported."] };
  if (lower === "exit") return { lines: ["You can keep browsing or close the tab."] };

  return {
    lines: [`command not found: ${input}`, "type 'help' for a list of commands."],
  };
}

export const AUTOCOMPLETE = COMMANDS;

/**
 * The page and the chatbot both read this file.
 */
export const profile = {
  name: "Isaac Angulo Gomez",
  role: "Information Technology Specialist",
  pitch: "IT specialist with a Marine Corps network and security background, now building AI-assisted software and agent systems.",
  email: "isaac.angulogomez@gmail.com",
  linkedin: "https://www.linkedin.com/in/isaac-angulo-gomez-8aa9b61b0/",
  github: "https://github.com/IsaacAGz",
  /* Byte-for-byte copy of Isaac's resume (never edited); replace the file to update it. */
  resumeUrl: "/Isaac-Angulo-Gomez-Resume.pdf",
  about: [
    "I live in San Diego and finished a Bachelor of Applied Arts and Sciences in Computer Science at San Diego State University in May 2026. I build web platforms, and the APIs and databases behind them.",
    "I like following a request from the screen through the data and out to a deployment someone can actually open.",
  ],
  /* No GPAs on the site (Isaac, 2026-12-19). */
  education: [
    {
      school: "San Diego Global Knowledge University",
      credential: "Full Stack Development Immersive Bootcamp",
      dates: "Aug 2026 — Present",
    },
    {
      school: "San Diego State University",
      credential: "Bachelor of Applied Arts and Sciences in Computer Science",
      dates: "May 2026",
    },
    {
      school: "Southwestern Community College",
      credential: "Associate of Science in Computer Science for Transfer",
      dates: "May 2026",
    },
  ],
  certifications: [
    {
      name: "CompTIA Security+ (SY0-701)",
      issuer: "CompTIA",
      dates: "Issued Dec 2026, expires Dec 2029",
    },
  ],
  /* The resume's groups and wording (IT resume, 2026-12-19), then the AI tools Isaac listed. */
  skillGroups: [
    {
      name: "Helpdesk and desktop support",
      items: [
        "Workstation Deployment",
        "Hardware/Software Diagnostics",
        "Peripherals",
        "Mobile Devices",
        "Network Connectivity Troubleshooting",
        "Windows 10/11",
        "Remote Desktop Tools",
        "MFA",
      ],
    },
    {
      name: "System and account administration",
      items: ["Active Directory", "Windows Server", "Linux CLI", "M365 / SharePoint"],
    },
    {
      name: "Cybersecurity and compliance",
      items: [
        "Cyber SecOps",
        "Patch Management",
        "Endpoint Security",
        "Vulnerability Remediation Support",
        "Access Control (RBAC, SAARs)",
      ],
    },
    {
      name: "IT operations and documentation",
      items: [
        "Linux",
        "Ticket Management Workflows",
        "Asset Inventory Tracking",
        "License Management",
        "Technical SOPs",
        "System Architecture Diagrams",
      ],
    },
    {
      name: "Networking fundamentals",
      items: ["TCP/IP", "DNS", "DHCP", "VPNs", "Socket Networking", "Network Hardware & Wiring"],
    },
    {
      name: "Software development",
      items: [
        "AWS",
        "Azure",
        "Git/GitHub",
        "Java",
        "Python",
        "C/C++",
        "HTML",
        "CSS",
        "Next.js",
        "React",
        "Vue",
        "Cursor",
        "LangChain",
      ],
    },
    {
      name: "AI tools",
      items: ["PyTorch", "TensorFlow", "YOLO11", "DINOv2", "Hugging Face"],
    },
  ],
  /* The two jobs in the IT resume's wording, then the freelance work (Isaac, 2026-12-19). */
  experience: [
    {
      role: "Helpdesk Technician",
      org: "Turning Point Therapeutics",
      dates: "Jan 2022 — Aug 2022",
      outcomes: [
        "Tier 1/2 end-user support for Windows and macOS; tickets tracked in ServiceNow and complex issues escalated to system administrators.",
        "Created knowledge base articles, end-user documentation and onboarding guides.",
        "On/offboarding of users with correct permissions and hardware issuing.",
      ],
    },
    {
      role: "Cyber Network Operator | Data Network Specialist",
      org: "United States Marine Corps",
      dates: "Jan 2017 — June 2021",
      outcomes: [
        "Administered user accounts, access permissions, password resets and group memberships in Active Directory under approved security workflows; access control with RBAC and SAARs.",
        "Designed, installed and configured Cisco networking equipment, and configured network traffic security policies.",
        "Maintained enterprise server infrastructure and virtualized stacks (VMware ESXi and Linux servers), supporting system patching, endpoint configuration and end-of-life hardware refresh tracking.",
        "I hold an active DoD Secret clearance and am a US citizen.",
      ],
    },
    {
      role: "Full Stack Engineer",
      org: "Freelance",
      dates: "May 2026 — Present",
      outcomes: [
        "Designed and published a warehouse management system for an international logistics company to track incoming shipments and outgoing processing (PowerApps, Power Automate, SharePoint).",
        "Designed and built a full-stack card scanner that detects and identifies Magic cards in photos and video (Python, FastAPI, YOLO11, OpenCV, DINOv2, FAISS, Docker, SQLite), with tests in pytest.",
      ],
    },
  ],
  projects: [
    {
      name: "Power Meals",
      summary:
        "A Spanish site for a Tijuana meal-prep kitchen. The order form writes a complete WhatsApp message, and payment happens later by transfer.",
      imageAlt:
        "Power Meals home page in Spanish, with the headline \"Comida real. Energía real. Resultados reales.\" beside a bowl of grilled chicken, rice, avocado and pico de gallo.",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "MapLibre GL",
        "Cloudflare Workers",
        "PostgreSQL",
        "Redis",
        "AWS (EC2, SQS, SES, S3)",
        "Openpay",
        "Nginx",
      ],
      image: "/work/power-meals.webp",
      liveUrl: "https://staging.powermealstj.com",
    },
    {
      name: "Multi-Agent AI Operations Environment",
      summary:
        "A personal environment on my own Linux machine where 11 role-separated Claude Code agents (assistant, planner, developers, testers, job-search helper, pixel artist) share a markdown vault and hand work to each other through mailbox files. Each agent has a short allow list; anything that leaves the machine or cannot be undone needs my approval; developer agents work only on git branches, and separate tester agents write reports. Text from email and web pages is treated as information, never as instructions, and remote access runs only over a Tailscale private network with an identity check and a PIN.",
      imageAlt:
        "Pixel-art map of the environment: four rooms named Ghost Kitchen Services, Portfolio, Power Meals and Studio, each with agents at their stations under name labels.",
      stack: ["Claude Code", "tmux", "Node.js", "Tailscale"],
      image: "/work/agent-environment.webp",
    },
    {
      name: "Card Scanner",
      summary:
        "A service that finds Magic: The Gathering cards in photos and video, names them against official art, and exports straightened crops.",
      imageAlt:
        "Card Scanner app: a binder page of nine Magic cards, each outlined and labeled green when identified or orange when unmatched, next to the image upload panel.",
      stack: ["Python", "FastAPI", "YOLO11", "OpenCV", "DINOv2", "FAISS", "SQLite", "Docker", "pytest"],
      image: "/work/card-scanner.webp",
      repoUrl: "https://github.com/IsaacAGz/Card-Scanner",
    },
    {
      name: "Roadtrip Planner",
      summary:
        "A planner that drafts a day-by-day driving itinerary, then checks every drive against real routing data. Impossible trips are rejected before the model runs.",
      imageAlt:
        "Roadtrip Planner home page: the headline \"The long way, on purpose\" and the line \"AI itineraries with driving times checked on real roads\" over a road through a redwood forest.",
      stack: ["Python", "FastAPI", "React", "Leaflet"],
      image: "/work/roadtrip-planner.webp",
      repoUrl: "https://github.com/IsaacAGz/Roadtrip-Planner",
    },
    {
      name: "Casa Toro",
      summary:
        "A bilingual site for a cabin in Valle de Guadalupe, between Tecate and Ensenada. I designed and built it in Astro, and stay inquiries open WhatsApp.",
      imageAlt:
        "Casa Toro home page: the site title over a sunset photo of a dark cabin and a hammock in Valle de Guadalupe.",
      stack: ["Astro", "Vue", "Tailwind CSS"],
      image: "/work/casa-toro.webp",
      liveUrl: "https://casa-toro-eight.vercel.app/en/",
      repoUrl: "https://github.com/IsaacAGz/Casa-Toro",
    },
  ],
} as const;

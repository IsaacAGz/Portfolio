/**
 * The page and the chatbot both read this file.
 */
export const profile = {
  name: "Isaac Angulo Gomez",
  role: "AI Engineer | Software Engineer",
  pitch: "I build and ship AI and web software end to end, with a security background from the Marine Corps.",
  email: "isaac.angulogomez@gmail.com",
  linkedin: "https://www.linkedin.com/in/isaac-angulo-gomez-8aa9b61b0/",
  github: "https://github.com/IsaacAGz",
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
  skillGroups: [
    {
      name: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "C", "C++", "Java", "SQL", "PowerFX", "HTML", "CSS"],
    },
    {
      name: "AI and machine learning",
      items: ["PyTorch", "TensorFlow", "YOLO11", "DINOv2", "Hugging Face"],
    },
    {
      name: "Frameworks and data",
      items: [
        "FastAPI",
        "Node.js",
        "Express",
        "React",
        "Next.js",
        "Astro",
        "Vue",
        "REST APIs",
        "Kafka",
        "PostgreSQL",
        "SQLite",
        "MySQL",
        "Redis",
      ],
    },
    {
      name: "Tooling and DevOps",
      items: [
        "Git/GitHub",
        "GitHub Actions (CI/CD)",
        "Docker",
        "pytest",
        "Vitest",
        "Linux/Bash",
        "AWS (EC2, SQS, SES, S3)",
        "Azure",
        "Cloudflare",
      ],
    },
    {
      name: "Systems and networking",
      items: ["Cisco", "TCP/IP", "DNS", "DHCP", "VPNs", "Active Directory", "VMware ESXi"],
    },
  ],
  experience: [
    {
      role: "Full Stack Engineer",
      org: "Freelance",
      dates: "May 2026 — Present",
      outcomes: [
        "Designed and published a warehouse management system for an international logistics company to track incoming shipments and outgoing processing (PowerApps, Power Automate, SharePoint).",
        "Designed and built a full-stack card scanner that detects and identifies Magic cards in photos and video (Python, FastAPI, YOLO11, OpenCV, DINOv2, FAISS, Docker, SQLite), with tests in pytest.",
      ],
    },
    {
      role: "Helpdesk Technician",
      org: "Turning Point Therapeutics",
      dates: "Jan 2022 — Aug 2022",
      outcomes: [
        "Supported Windows and Mac users on software, hardware, printers, and network access, and tracked tickets in ServiceNow through resolution or escalation.",
        "Wrote knowledge-base articles and onboarding guides, and handled account permissions and equipment when people joined or left.",
      ],
    },
    {
      role: "Cyber Network Operator | Data Network Specialist",
      org: "United States Marine Corps, Marine Corps Air Station Miramar",
      dates: "Jan 2017 — June 2021",
      outcomes: [
        "Supported aviation defense and communication equipment, networks and servers for 300+ users in garrison and tactical environments.",
        "Designed, installed and secured Cisco networks under traffic security policies; managed Active Directory accounts and permissions, Linux servers and VMware ESXi servers.",
        "Worked with cross-functional technical teams to troubleshoot defects, execute patch deployments and document system baselines.",
        "I hold an active DoD Secret clearance and am a US citizen.",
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

/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION — LAI JIE YING (jieying-lai.github.io)
 * ============================================================================
 * Edit this single file to personalize your bio, projects, experience,
 * technical stack, and contact links. Everything on the site updates
 * automatically with zero build step required.
 */

window.PORTFOLIO_DATA = {
  profile: {
    monogram: "JY",
    fullName: "Lai Jie Ying",
    shortName: "Jie Ying",
    role: "Software Engineer & Full-Stack Developer",
    statusBadge: "Open to Software Engineering & Full-Stack Roles",
    location: "Malaysia",
    timezone: "Asia/Kuala_Lumpur",
    university: "Universiti Tunku Abdul Rahman (UTAR)",
    email: "jieying.lai@example.com", // ← Replace with your preferred email
    github: "https://github.com/jieying-lai",
    linkedin: "https://linkedin.com/in/jieying-lai", // ← Replace with your LinkedIn URL
    resumeUrl: "#", // ← Replace with your resume PDF link (e.g., "./assets/resume.pdf")
    heroHeadline: {
      line1: "Engineering",
      italicAccent: "Timeless",
      line2: "Digital Systems."
    },
    heroSubcopy:
      "Full-stack software engineer crafting resilient architectures, explainable AI platforms, and cinematic web experiences—where rigorous systems engineering meets editorial precision.",
    stats: [
      { value: "04+", label: "Flagship Systems" },
      { value: "Full-Stack", label: "Web · Mobile · AI" },
      { value: "UTAR", label: "Software Engineering" },
      { value: "SDG 4·8·10", label: "Impact-Driven Tech" }
    ]
  },

  philosophy: {
    eyebrow: "Engineering Philosophy",
    statement:
      "Great software should feel inevitable—architected for scale beneath the surface, and composed with unmistakable poise on screen.",
    pillars: [
      {
        index: "01",
        title: "Architectural Clarity",
        description:
          "Decoupled modules, strict domain boundaries, and clean data contracts that keep complex systems maintainable long after launch."
      },
      {
        index: "02",
        title: "Human-Centered Intelligence",
        description:
          "Translating AI models and intricate workflows into transparent, explainable interfaces that empower real-world decision-making."
      },
      {
        index: "03",
        title: "Cinematic Performance",
        description:
          "Obsessing over 60fps interaction fidelity, typographic rhythm, and responsive polish so every product feels crafted—not merely assembled."
      }
    ]
  },

  projects: [
    {
      id: "careerlens-ai",
      index: "01",
      title: "CareerLens AI",
      subtitle: "AI Career Intelligence & Workforce Future-Readiness Platform",
      category: "AI & Full-Stack",
      year: "2026",
      role: "Team Leader · Full-Stack & AI Architect",
      image: "assets/project-careerlens.jpg",
      summary:
        "An AI-powered workforce intelligence platform that evaluates emerging AI displacement risks, matches talent to resilient future roles with explainable competency breakdowns, and generates verified reskilling pathways.",
      metrics: [
        { label: "Impact Track", value: "UN SDG 4, 8 & 10" },
        { label: "Leadership", value: "Team of 4 · High Five" },
        { label: "Core Engine", value: "Explainable Matching" }
      ],
      stack: ["Python", "AI / ML", "Full-Stack Web", "Data Pipelines", "Explainable AI", "System Design"],
      highlights: [
        "Led a 4-member engineering team (Team High Five) under the Aiversecity Future-Ready Workforce Domain.",
        "Architected an explainable competency-matching pipeline that surfaces concrete skill gaps rather than opaque black-box scores.",
        "Mapped personalized reskilling pathways directly to UN Sustainable Development Goals 4 (Quality Education), 8 (Decent Work), and 10 (Reduced Inequalities).",
        "Designed an end-to-end interactive web experience uniting data visualization, model inference, and career guidance."
      ],
      links: {
        github: "https://github.com/jieying-lai",
        live: ""
      }
    },
    {
      id: "smart-healthcare",
      index: "02",
      title: "Smart Healthcare System",
      subtitle: "Modular Clinical Scheduling & Multi-Role Consultation Suite",
      category: "Systems Architecture",
      year: "2026",
      role: "Lead Software Architect · Java Engineer",
      image: "assets/project-healthcare.jpg",
      summary:
        "A standalone Java desktop clinical management suite engineered for appointment orchestration, real-time patient queue monitoring, and multi-role consultation workflows with strict object-oriented design.",
      metrics: [
        { label: "Architecture", value: "Layered MVC" },
        { label: "Security", value: "Polymorphic RBAC" },
        { label: "Runtime", value: "Pure Java Swing/AWT" }
      ],
      stack: ["Java 17+", "Swing / AWT", "Layered MVC", "RBAC", "Object-Oriented Design", "File Persistence"],
      highlights: [
        "Engineered polymorphic Role-Based Access Control (RBAC) cleanly separating Patient, Doctor, and Administrator operational domains.",
        "Structured a strictly decoupled layered MVC package hierarchy to isolate domain entities, business lifecycles, and presentation views.",
        "Implemented automated appointment status transitions and live queue orchestration for high-reliability clinical workflows."
      ],
      links: {
        github: "https://github.com/jieying-lai",
        live: ""
      }
    },
    {
      id: "social-platform",
      index: "03",
      title: "Omni-Channel Social Engine",
      subtitle: "Cross-Platform Full-Stack Social Application (Web · Mobile · API)",
      category: "AI & Full-Stack",
      year: "2026",
      role: "Full-Stack Developer",
      image: "assets/project-social.jpg",
      summary:
        "A unified multi-client social platform spanning a responsive web application, native-feel mobile client, and dedicated backend API server designed for real-time community interaction.",
      metrics: [
        { label: "Clients", value: "Web + Mobile" },
        { label: "Topology", value: "Monorepo Full-Stack" },
        { label: "Design", value: "Modular Components" }
      ],
      stack: ["TypeScript", "React", "React Native", "Node.js", "REST API", "Component Architecture"],
      highlights: [
        "Structured a cohesive multi-surface codebase uniting Web, Mobile, and Backend Server services under shared architectural conventions.",
        "Built reusable UI primitives, custom state hooks, and responsive layouts tailored for both desktop and mobile ergonomics.",
        "Engineered scalable backend endpoints supporting authentication, feed delivery, and interactive social workflows."
      ],
      links: {
        github: "https://github.com/jieying-lai",
        live: ""
      }
    },
    {
      id: "luminous-lab",
      index: "04",
      title: "Luminous Interactive Lab",
      subtitle: "Generative Canvas Particle & Festive Light Installations",
      category: "Creative Tech",
      year: "2026",
      role: "Creative Technologist & Frontend Engineer",
      image: "assets/project-creative.jpg",
      summary:
        "A curated collection of real-time interactive web artworks—including Neon Christmas Tree and Chinese New Year light installations—exploring procedural particle physics, luminous bloom, and zero-dependency 60fps canvas choreography.",
      metrics: [
        { label: "Frame Rate", value: "60 FPS Fluid" },
        { label: "Dependencies", value: "Zero-Bloat Native" },
        { label: "Medium", value: "HTML5 Canvas / Math" }
      ],
      stack: ["HTML5 Canvas", "JavaScript ES6+", "Procedural Animation", "Particle Physics", "CSS Lighting", "Interactive UI"],
      highlights: [
        "Crafted procedural 3D-projected particle spirals, dynamic glow shaders, and interactive pointer physics in pure browser graphics.",
        "Balanced rich atmospheric aesthetics with crisp load times and smooth responsiveness across desktop and mobile screens.",
        "Demonstrates the creative intersection of mathematical geometry, visual storytelling, and frontend performance."
      ],
      links: {
        github: "https://github.com/jieying-lai",
        live: ""
      }
    }
  ],

  capabilities: [
    {
      index: "01",
      domain: "Frontend & Interactive Craft",
      tagline: "Interfaces with editorial poise and fluid 60fps responsiveness.",
      skills: ["TypeScript", "JavaScript (ES6+)", "React / Next.js", "React Native", "HTML5 & CSS3", "Tailwind CSS", "Canvas / WebGL", "Motion Design"]
    },
    {
      index: "02",
      domain: "Backend & Systems Engineering",
      tagline: "Clean, modular architectures built for reliability and clarity.",
      skills: ["Node.js", "Python", "Java (11/17/21)", "RESTful APIs", "Layered MVC", "RBAC & Auth", "SQL & Relational DBs", "Object-Oriented Design"]
    },
    {
      index: "03",
      domain: "AI & Data Intelligence",
      tagline: "Practical, explainable intelligence integrated into real products.",
      skills: ["AI / ML Workflows", "Explainable AI", "LLM Integration", "Data Pipelines", "Feature Engineering", "Competency Modeling"]
    },
    {
      index: "04",
      domain: "Tooling, Design & Leadership",
      tagline: "From Figma concept to versioned, production-ready deployment.",
      skills: ["Git & GitHub", "GitHub Pages / CI", "Figma Systems", "Technical Leadership", "Agile Delivery", "Open-Source Workflows"]
    }
  ],

  journey: [
    {
      period: "2026 — Present",
      role: "Team Leader & Full-Stack AI Architect",
      organization: "CareerLens AI · Team High Five",
      description:
        "Directed product architecture and engineering delivery for an AI career-intelligence platform aligned with UN SDGs 4, 8, and 10."
    },
    {
      period: "2025 — 2026",
      role: "Full-Stack & Systems Builder",
      organization: "Independent Engineering & Creative Lab",
      description:
        "Engineered cross-platform social applications, modular Java clinical management systems, and generative HTML5 Canvas interactive experiences."
    },
    {
      period: "2024 — Present",
      role: "Software Engineering / Computing",
      organization: "Universiti Tunku Abdul Rahman (UTAR)",
      description:
        "Deepening foundations in software architecture, data structures, object-oriented design, AI systems, and collaborative tech community events."
    },
    {
      period: "Ongoing",
      role: "Community & Tech Event Contributor",
      organization: "DevDay & Open-Source Kickstart",
      description:
        "Actively contributing to developer community programs, technical event orchestration, and open-source learning initiatives."
    }
  ]
};

// Full factual project information retained for future case studies.
export const projects = [
  {
    "id": "studioops",
    "number": "01",
    "name": "StudioOps Copilot",
    "subtitle": "AI Release Readiness Platform",
    "description": "Full-stack TypeScript and AI release readiness platform that turns unstructured launch briefs into validated tasks, evaluates deterministic readiness checks with explicit approval gates, and streams context-aware Copilot recommendations over SSE. Built with React 19, Fastify, PostgreSQL, Prisma 7, Zod 4, and the Anthropic Claude SDK (live Claude + deterministic DEMO mode), packaged with Docker, 73 automated unit and PostgreSQL integration tests in GitHub Actions CI, and deployed on Railway.",
    "stack": "TypeScript · React 19 · Fastify · PostgreSQL · Prisma · Anthropic SDK · Docker · Railway",
    "highlights": [
      {
        "title": "AI WORKFLOW",
        "description": "Unstructured launch briefs are extracted into validated tasks, with live Claude and a deterministic DEMO mode."
      },
      {
        "title": "READINESS CHECKS",
        "description": "Deterministic readiness checks run against explicit rules, and approval gates keep AI output from becoming a title until a person reviews it."
      },
      {
        "title": "COPILOT STREAMING",
        "description": "Context-aware Copilot recommendations stream over Server-Sent Events."
      }
    ],
    "links": [
      {
        "href": "https://studioops-copilot-production.up.railway.app",
        "label": "Live App"
      },
      {
        "href": "https://github.com/milan-stanojevic-rs/studioops-copilot",
        "label": "GitHub"
      }
    ],
    "images": [
      {
        "src": "/projects/studioops-copilot/dashboard.png",
        "alt": "StudioOps Copilot dashboard showing title readiness, open blockers and the launch runway",
        "width": 2880,
        "height": 1800
      },
      {
        "src": "/projects/studioops-copilot/copilot.png",
        "alt": "StudioOps Copilot panel answering which titles are blocked, with citations checked against the database",
        "width": 2880,
        "height": 1800
      }
    ]
  },
  {
    "id": "fluxo",
    "number": "02",
    "name": "Fluxo",
    "subtitle": "AI-Powered Personal Finance Platform",
    "description": "A full-stack personal finance application for tracking transactions, monthly budgets and savings goals, with a Claude AI assistant where users ask questions and get streamed insights based on their own financial data.",
    "stack": "React 19 · TypeScript · Redux Toolkit · RTK Query · Tailwind CSS · Fastify · Prisma · PostgreSQL · Claude AI",
    "highlights": [
      {
        "title": "AI STREAMING",
        "description": "Claude integration using Server-Sent Events for real-time streamed responses."
      },
      {
        "title": "AUTHENTICATION",
        "description": "JWT access tokens with HTTP-only refresh cookies, refresh rotation and automatic session recovery."
      },
      {
        "title": "ARCHITECTURE",
        "description": "pnpm/Turborepo monorepo with shared Zod schemas and TypeScript types across frontend and backend."
      }
    ],
    "links": [
      {
        "href": "https://fluxo-milan.vercel.app",
        "label": "Live App"
      },
      {
        "href": "https://github.com/milan-stanojevic-rs/fluxo",
        "label": "GitHub"
      }
    ],
    "images": [
      {
        "src": "/projects/fluxo/dashboard.png",
        "alt": "Fluxo personal finance dashboard",
        "width": 1919,
        "height": 1079
      },
      {
        "src": "/projects/fluxo/ai-assistant.png",
        "alt": "Fluxo AI assistant powered by Claude answering a question about the user's spending with streamed, personalized insights",
        "width": 447,
        "height": 1079
      }
    ]
  },
  {
    "id": "recept",
    "number": "03",
    "name": "Recept Studio",
    "subtitle": "AI Content Workflow: Brand Brief to Instagram Posts",
    "description": "A Next.js, React 19 and TypeScript web application and CLI with PostgreSQL that turns a short brand brief into three Instagram posts: a carousel, an image and a reel.",
    "stack": "Next.js · React 19 · TypeScript · PostgreSQL · Anthropic API (Claude) · Image/Video APIs · Vitest · Docker Compose",
    "highlights": [
      {
        "title": "AI WORKFLOW",
        "description": "Multi-stage workflow that analyzes the brand, plans the content and produces a carousel, an image and a reel."
      },
      {
        "title": "RESUMABLE PHASES",
        "description": "Each pipeline phase is persisted, so workflows can resume from any stage."
      },
      {
        "title": "FACT CHECKING",
        "description": "Demo for GymBeam Hrvatska: product facts are extracted from structured page data and validated in code."
      }
    ],
    "links": [
      {
        "href": "https://github.com/milan-stanojevic-rs/gymbeam-recept",
        "label": "GitHub"
      }
    ],
    "images": [
      {
        "src": "/projects/recept-studio/results.png",
        "alt": "Recept Studio showing three finished Instagram posts for the GymBeam Hrvatska demo: a carousel, a reel and an image",
        "width": 1200,
        "height": 627
      },
      {
        "src": "/projects/recept-studio/brief.png",
        "alt": "Recept Studio new brief screen with the recipe phases from brief and brand analysis to plan, production, quality check and delivery",
        "width": 2880,
        "height": 1800
      }
    ]
  },
  {
    "id": "peopleops",
    "number": "04",
    "name": "PeopleOps Admin Portal",
    "subtitle": "Enterprise People Operations Dashboard",
    "description": "A responsive React and TypeScript admin application inspired by real-world HR and People Operations workflows, focused on reusable UI architecture, accessibility, responsive design and testing.",
    "stack": "React 19 · TypeScript · React Router · SCSS · Vitest · React Testing Library · Playwright",
    "highlights": [
      {
        "title": "UI ARCHITECTURE",
        "description": "Feature-based React structure with reusable UI components, lightweight state management and service boundaries."
      },
      {
        "title": "QUALITY",
        "description": "Vitest, React Testing Library and Playwright coverage with GitHub Actions CI validation."
      },
      {
        "title": "ACCESSIBILITY",
        "description": "Semantic navigation, keyboard-friendly interactions, focus-aware UI patterns and accessible application states."
      }
    ],
    "links": [
      {
        "href": "https://peopleops-admin-portal.vercel.app",
        "label": "Live App"
      },
      {
        "href": "https://github.com/milan-stanojevic-rs/peopleops-admin-portal",
        "label": "GitHub"
      }
    ],
    "images": [
      {
        "src": "/projects/peopleops/dashboard-light.png",
        "alt": "PeopleOps Admin Portal dashboard",
        "width": 1919,
        "height": 951
      },
      {
        "src": "/projects/peopleops/mobile-employees.png",
        "alt": "PeopleOps employee experience on mobile",
        "width": 498,
        "height": 950
      }
    ]
  },
  {
    "id": "employee",
    "number": "05",
    "name": "Employee Management",
    "subtitle": "Full-Stack Employee Management & Screen Recording",
    "description": "A full-stack React and Express application for managing employee records, with SQLite persistence, runtime validation and browser-native screen sharing and recording.",
    "stack": "React · TypeScript · Express 5 · SQLite · Zod · MediaStream · MediaRecorder",
    "highlights": [
      {
        "title": "FULL-STACK FLOW",
        "description": "React client connected to an Express 5 REST API with SQLite persistence and a dedicated repository layer."
      },
      {
        "title": "VALIDATION & DATA",
        "description": "Zod validation for request payloads and database rows, with prepared SQLite statements and typed domain models."
      },
      {
        "title": "BROWSER APIs",
        "description": "Native screen sharing and recording with getDisplayMedia, MediaStream, MediaRecorder, Blob URLs and lifecycle cleanup."
      }
    ],
    "links": [
      {
        "href": "https://github.com/milan-stanojevic-rs/employee-management-app",
        "label": "View Source"
      }
    ],
    "images": [
      {
        "src": "/projects/employee-management/employees.png",
        "alt": "Employee Management application showing the employee directory",
        "width": 1919,
        "height": 1025
      },
      {
        "src": "/projects/employee-management/screen-recorder.png",
        "alt": "Employee Management screen sharing and recording interface",
        "width": 1919,
        "height": 1032
      }
    ]
  }
] as const

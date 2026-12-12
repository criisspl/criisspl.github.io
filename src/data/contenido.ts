// Único fichero con textos personales. Todo lo que empieza por «TODO:» está pendiente de que Cristina
// lo escriba: no se inventa nada sobre ella. Al sustituir un marcador, la web lo muestra como texto normal.
import type { Contenido } from "../lib/tipos.ts";

export const contenido = {
  nombre: "Cristina Santos",
  titular: "Frontend developer",
  sobreMi: [
    "Hi! I'm a developer with 5+ years of work behind me. Frontend is my happy place, but every now and then I sneak over to the backend just to see how the other half lives.",
    "My day-to-day is React, Next.js, Vue, Node, PHP, Bash and MySQL. On side projects I play with Python, and I'm currently learning Go. I love picking up new languages and tinkering with code to see how many different ways there are to solve the same problem."
  ],
  proyectos: [
    {
      slug: "showroom",
      nombre: "Showroom",
      descripcion:
        "Web app that finds your color palette, body type and style, stores your clothes and builds outfits for the occasion and the weather. Data stays on your device; AI is optional and asks permission.",
      tecnologias: ["Svelte 5", "TypeScript", "Vite", "IndexedDB", "Cloudflare Workers"],
      enlace: "https://github.com/criisspl/showroom",
      demo: "https://showroom.santosplazacristina.workers.dev/",
      caso: {
        problema:
          "Image-consulting apps usually ask for an account and upload your selfies to a server. Showroom works out your color palette, body type and style and builds outfits from your own clothes without an account, and without your photos leaving your phone unless you say so.",
        funciones: [
          "Color analysis on the device: you pick your skin, eye and hair colors on a selfie, answer a few questions and get one of 12 seasons, plus the two closest ones.",
          "Body type (Kibbe, 10 types) and a style profile from your answers, with key pieces, make-up and hair colors in your palette.",
          "Wardrobe: upload your clothes with a photo; the main color is detected on the device.",
          "Three outfits for the occasion and the weather, never mixing clashing pieces and suggesting what is missing.",
          "\u201cShould I buy it?\u201d: a verdict on a garment based on your palette, body, style and what you already own.",
          "Installable as an app from the browser and works offline, except the optional AI."
        ],
        decisiones: [
          "Local-first: profile, clothes, photos and outfits live in IndexedDB on each device. No accounts and no database.",
          "The AI is optional and asks permission before sending any photo. A Cloudflare Worker only relays the request: the API key is a Cloudflare secret and nothing is stored.",
          "Optional cloud backup encrypted on the device, so the server only ever sees unreadable data.",
          "The interface is moving from plain JavaScript to Svelte 5 one screen at a time, with each screen's logic in a tested TypeScript module.",
          "No third-party fonts, scripts or CDNs: everything is served by the app itself."
        ],
        captura: {
          src: "proyectos/showroom.png",
          alt: "Showroom on a phone (Spanish UI): the \u201cWhat do I wear?\u201d screen with today\u2019s occasion and weather and a first outfit built from the wardrobe"
        }
      }
    },
    {
      slug: "commitcat",
      nombre: "commitcat",
      descripcion:
        "Go CLI that reads your staged diff and suggests a Conventional Commits message. Uses a local Ollama model by default, so your code never leaves your machine; Claude is optional with an API key.",
      tecnologias: ["Go", "Cobra", "Ollama", "Claude API", "GitHub Actions"],
      enlace: "https://github.com/criisspl/claude-config/tree/main/tools/commitcat"
    },
    {
      slug: "pixelalt",
      nombre: "pixelalt",
      descripcion:
        "Python CLI that downloads a URL's images, audits their accessibility (missing alt, wrongly empty alt, generic alt) and writes alt text with a local vision model via Ollama. Claude is optional.",
      tecnologias: ["Python", "Typer", "httpx", "BeautifulSoup", "Ollama"],
      enlace: "https://github.com/criisspl/claude-config/tree/main/tools/pixelalt"
    },
    {
      slug: "claude-config",
      nombre: "claude-config",
      descripcion:
        "Claude Code plugin with 16 hooks that block force pushes, pushes to main, dangerous rm -rf and secrets in code, tested in CI against 309 red-team cases. Splits each task across Opus, Sonnet and Haiku to spend fewer tokens.",
      tecnologias: ["Shell", "JavaScript", "Python", "GitHub Actions"],
      enlace: "https://github.com/criisspl/claude-config"
    },
    {
      slug: "job-offer-finder",
      nombre: "Job offer finder",
      descripcion:
        "Upload your CV as a PDF, say what you're looking for, and AI scores job offers from 0 to 100 by how well they fit you. Data stays in your browser; use the app's AI or your own, including local Ollama.",
      tecnologias: ["Next.js", "TypeScript", "Dexie", "Upstash", "Groq", "Ollama"],
      enlace: "https://github.com/criisspl/buscador-ofertas",
      demo: "https://buscador-ofertas-gamma.vercel.app/",
      caso: {
        problema:
          "Job boards make you read every offer to find out whether it fits. This app reads your CV and scores each offer by how well it matches you, while your CV, offers and applications stay in your browser.",
        funciones: [
          "Reads your CV from a PDF in the browser and turns it into a profile you can review; it is only sent to the AI after you accept.",
          "Searches Remotive, Adzuna and Jooble, imports an offer from a link or lets you add one by hand, and removes duplicates.",
          "Scores each offer from 0 to 100 and says what you meet and what you are missing.",
          "Tracks your applications and drafts a cover letter you can edit.",
          "Optional Gmail follow-up: reads the last two weeks (read-only, from the browser) and proposes status changes that you approve.",
          "Encrypted cloud backup with an alias and a password."
        ],
        decisiones: [
          "Data in IndexedDB with Dexie: privacy with no accounts and no server cost.",
          "Two AI paths: the app's AI (Groq, with Mistral as fallback) through a server that stores nothing, or your own provider or local Ollama, called straight from the browser with your key encrypted by your password.",
          "CV and offers are treated as data, not instructions: they go in as user messages and every AI answer is validated with Zod.",
          "Importing by link defends against SSRF: only public IPs on ports 80 and 443, every redirect revalidated, and size and time limits.",
          "Backups are encrypted in the browser (PBKDF2, HKDF and AES-GCM); the server only keeps the encrypted blob.",
          "No LinkedIn scraping: only job APIs that allow it."
        ],
        captura: {
          src: "proyectos/job-offer-finder.png",
          alt: "Job offer finder in demo mode on a phone (Spanish UI): offers scored 95 out of 100 with the requirements the profile meets"
        }
      }
    },
    {
      slug: "finance-tracker",
      nombre: "Finance tracker",
      descripcion:
        "Personal finance web app that compares your monthly income and spending against 6 money rules. Your data is encrypted in the browser with a password only you know: the server stores a block nobody else can read.",
      tecnologias: ["React 19", "TypeScript", "Vite", "Supabase", "Web Crypto", "Vitest"],
      enlace: "https://github.com/criisspl/gestor-finanzas",
      demo: "https://gestor-finanzas-8rd.pages.dev/",
      caso: {
        problema:
          "Most finance apps keep your income and spending readable on their servers. This one checks each month against 6 money rules while encrypting everything in the browser with a password only you know.",
        funciones: [
          "Fixed income and expenses that repeat every month, plus day-to-day spending and investment contributions.",
          "Monthly summary: income, spent, invested and what is left to save, with a breakdown by category.",
          "Your pay split into budget lines, each linked to its account, with leftovers carried over to the next cycle.",
          "Debts with partial payments, and money other people owe you.",
          "The 6 rules (essentials, rent, leisure, investment, emergency fund and a financial independence target) with a status for each one."
        ],
        decisiones: [
          "End-to-end encryption with Web Crypto: a key derived from your password with PBKDF2 (600,000 iterations) and data encrypted with AES-GCM.",
          "Security enforced by the database, not the client: Row Level Security policies and check constraints in Postgres.",
          "Repository pattern: the interface does not know where data lives. You choose your own Supabase, this browser (encrypted) or sample data, so anyone can try it without an account.",
          "The rules are pure functions in a single file, tested with Vitest without a browser or a database."
        ],
        captura: {
          src: "proyectos/finance-tracker.png",
          alt: "Finance tracker in demo mode (Spanish UI): the month\u2019s income, spending, investment and savings, a breakdown bar by category, and the 6 money rules with a status for each"
        }
      }
    }
  ],
  contactos: [
    { etiqueta: "Email", valor: "santosplazacristina@gmail.com", prefijo: "mailto:" },
    { etiqueta: "GitHub", valor: "criisspl", prefijo: "https://github.com/" },
    { etiqueta: "LinkedIn", valor: "cristina-santos-plaza", prefijo: "https://www.linkedin.com/in/" }
  ]
} satisfies Contenido;

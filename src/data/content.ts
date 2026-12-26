// The only file with personal texts (code snippets go in snippets.ts). Anything starting with "TODO:" is waiting for Cristina
// to write it: nothing about her is made up. Once a placeholder is replaced, the site shows it as normal text.
import type { Content } from "../lib/types.ts";
import { snippets } from "./snippets.ts";

export const content = {
  name: "Cristina Santos",
  headline: "Frontend developer",
  about: [
    "Hi! I'm a developer with 5+ years of work behind me. Frontend is my happy place, but every now and then I sneak over to the backend just to see how the other half lives.",
    "My day-to-day is React, Next.js, Vue, Node, PHP, Bash and MySQL. On side projects I play with Python, and I'm currently learning Go. I love picking up new languages and tinkering with code to see how many different ways there are to solve the same problem."
  ],
  projects: [
    {
      slug: "showroom",
      name: "Showroom",
      description:
        "Web app that finds your color palette, body type and style, stores your clothes and builds outfits for the occasion and the weather. Data stays on your device; AI is optional and asks permission.",
      technologies: ["Svelte 5", "TypeScript", "Vite", "IndexedDB", "Cloudflare Workers"],
      apk: "apk/showroom.apk",
      demo: "https://showroom.santosplazacristina.workers.dev/",
      caseStudy: {
        problem:
          "Image-consulting apps usually ask for an account and upload your selfies to a server. Showroom works out your color palette, body type and style and builds outfits from your own clothes without an account, and without your photos leaving your phone unless you say so.",
        features: [
          "Color analysis on the device: you pick your skin, eye and hair colors on a selfie, answer a few questions and get one of 12 seasons, plus the two closest ones.",
          "Body type (Kibbe, 10 types) and a style profile from your answers, with key pieces, make-up and hair colors in your palette.",
          "Wardrobe: upload your clothes with a photo; the main color is detected on the device.",
          "Three outfits for the occasion and the weather, never mixing clashing pieces and suggesting what is missing.",
          "\u201cShould I buy it?\u201d: a verdict on a garment based on your palette, body, style and what you already own.",
          "Installable as an app from the browser and works offline, except the optional AI."
        ],
        decisions: [
          "Local-first: profile, clothes, photos and outfits live in IndexedDB on each device. No accounts and no database.",
          "The AI is optional and asks permission before sending any photo. A Cloudflare Worker only relays the request: the API key is a Cloudflare secret and nothing is stored.",
          "Optional cloud backup encrypted on the device, so the server only ever sees unreadable data.",
          "The interface is moving from plain JavaScript to Svelte 5 one screen at a time, with each screen's logic in a tested TypeScript module.",
          "No third-party fonts, scripts or CDNs: everything is served by the app itself."
        ],
        code: snippets.showroom,
        screenshot: {
          src: "screenshots/showroom.png",
          alt: "Showroom on a phone: the \u201cWhat do I wear?\u201d screen with today\u2019s occasion and weather and a first outfit built from the wardrobe"
        }
      }
    },
    {
      slug: "unveil",
      name: "Unveil",
      description:
        "Photo editor that fixes light, haze, grain and washed-out skies in one tap. No AI, so it never redraws a face or an object, and photos never leave your device.",
      technologies: ["Rust", "WebAssembly", "TypeScript", "Vite", "Playwright"],
      demo: "https://unveil.santosplazacristina.workers.dev/",
      apk: "apk/unveil.apk",
      caseStudy: {
        problem:
          "Many automatic photo editors lean on AI, which can change a face or make up detail that was never there. Unveil corrects the photo you took: every pixel is computed from the original ones, so nothing in the scene changes shape.",
        features: [
          "Edits one or many photos on its own, with a slider to compare before and after.",
          "Lifts dark and backlit photos, removes the haze of lens flares, cleans grain and brings clouds back to almost white skies.",
          "Seven sliders to adjust the result, and one button to use the same settings on every photo.",
          "Tap a dust spot and it disappears; the same point of the sensor is checked in the other photos too.",
          "Saves at up to 16 megapixels, one by one or all in a zip, keeping the date, camera and place of the original.",
          "Installable as an app from the browser and works offline."
        ],
        decisions: [
          "Classic image processing instead of AI: asymmetric least squares for haze, non-local means and wavelets for grain, and optimal transport for skies.",
          "Noise is measured in each photo. Real grain also dirties the color while texture does not, which keeps rock, fabric and hair from being smoothed away.",
          "The engine is Rust compiled to WebAssembly: 2 to 6 times faster than the same engine in TypeScript, with differences the eye cannot see.",
          "It runs in a Web Worker, so the page does not freeze, and it has no Rust dependencies.",
          "Dust removal starts with your tap: a fully automatic version also deleted clouds and icebergs.",
          "No server, no accounts and nothing stored. A strict Content Security Policy only lets the page load its own files."
        ],
        code: snippets.unveil,
        screenshot: {
          src: "screenshots/unveil.webp",
          alt: "Unveil on a phone: a sample bar scene, hazy and gray on the left half and clean with deep reds on the right half, with the save button and the first sliders below"
        }
      }
    },
    {
      slug: "claude-config",
      name: "claude-config",
      description:
        "Claude Code plugin with 16 hooks that block force pushes, pushes to main, dangerous rm -rf and secrets in code, tested in CI against 309 red-team cases. Splits each task across Opus, Sonnet and Haiku to spend fewer tokens.",
      technologies: ["Shell", "JavaScript", "Python", "GitHub Actions"],
      repo: "https://github.com/criisspl/claude-config",
      demo: "https://criisspl.github.io/claude-config/"
    },
    {
      slug: "job-offer-finder",
      name: "Job offer finder",
      description:
        "Upload your CV as a PDF, say what you're looking for, and AI scores job offers from 0 to 100 by how well they fit you. Data stays in your browser; use the app's AI or your own, including local Ollama.",
      technologies: ["Next.js", "TypeScript", "Dexie", "Upstash", "Groq", "Ollama"],
      apk: "apk/job-offer-finder.apk",
      demo: "https://buscador-ofertas-gamma.vercel.app/",
      caseStudy: {
        problem:
          "Job boards make you read every offer to find out whether it fits. This app reads your CV and scores each offer by how well it matches you, while your CV, offers and applications stay in your browser.",
        features: [
          "Reads your CV from a PDF in the browser and turns it into a profile you can review; it is only sent to the AI after you accept.",
          "Searches Remotive, Adzuna and Jooble, imports an offer from a link or lets you add one by hand, and removes duplicates.",
          "Scores each offer from 0 to 100 and says what you meet and what you are missing.",
          "Tracks your applications and drafts a cover letter you can edit.",
          "Optional Gmail follow-up: reads the last two weeks (read-only, from the browser) and proposes status changes that you approve.",
          "Encrypted cloud backup with an alias and a password."
        ],
        decisions: [
          "Data in IndexedDB with Dexie: privacy with no accounts and no server cost.",
          "Two AI paths: the app's AI (Groq, with Mistral as fallback) through a server that stores nothing, or your own provider or local Ollama, called straight from the browser with your key encrypted by your password.",
          "CV and offers are treated as data, not instructions: they go in as user messages and every AI answer is validated with Zod.",
          "Importing by link defends against SSRF: only public IPs on ports 80 and 443, every redirect revalidated, and size and time limits.",
          "Backups are encrypted in the browser (PBKDF2, HKDF and AES-GCM); the server only keeps the encrypted blob.",
          "No LinkedIn scraping: only job APIs that allow it."
        ],
        code: snippets.jobOfferFinder,
        screenshot: {
          src: "screenshots/job-offer-finder.png",
          alt: "Job offer finder in demo mode on a phone: offers scored 95 out of 100 with the requirements the profile meets"
        }
      }
    },
    {
      slug: "finance-tracker",
      name: "Finance tracker",
      description:
        "Personal finance web app that compares your monthly income and spending against 6 money rules. Your data is encrypted in the browser with a password only you know: the server stores a block nobody else can read.",
      technologies: ["React 19", "TypeScript", "Vite", "Supabase", "Web Crypto", "Vitest"],
      apk: "apk/finance-tracker.apk",
      demo: "https://gestor-finanzas-8rd.pages.dev/",
      caseStudy: {
        problem:
          "Most finance apps keep your income and spending readable on their servers. This one checks each month against 6 money rules while encrypting everything in the browser with a password only you know.",
        features: [
          "Fixed income and expenses that repeat every month, plus day-to-day spending and investment contributions.",
          "Monthly summary: income, spent, invested and what is left to save, with a breakdown by category.",
          "Your pay split into budget lines, each linked to its account, with leftovers carried over to the next cycle.",
          "Debts with partial payments, and money other people owe you.",
          "The 6 rules (essentials, rent, leisure, investment, emergency fund and a financial independence target) with a status for each one."
        ],
        decisions: [
          "End-to-end encryption with Web Crypto: a key derived from your password with PBKDF2 (600,000 iterations) and data encrypted with AES-GCM.",
          "Security enforced by the database, not the client: Row Level Security policies and check constraints in Postgres.",
          "Repository pattern: the interface does not know where data lives. You choose your own Supabase, this browser (encrypted) or sample data, so anyone can try it without an account.",
          "The rules are pure functions in a single file, tested with Vitest without a browser or a database."
        ],
        code: snippets.financeTracker,
        screenshot: {
          src: "screenshots/finance-tracker.png",
          alt: "Finance tracker in demo mode: the month\u2019s income, spending, investment and savings, a breakdown bar by category, and the money rules with a status for each"
        }
      }
    }
  ],
  contacts: [
    { label: "Email", value: "santosplazacristina@gmail.com", prefix: "mailto:" },
    { label: "GitHub", value: "criisspl", prefix: "https://github.com/" },
    { label: "LinkedIn", value: "cristina-santos-plaza", prefix: "https://www.linkedin.com/in/" }
  ]
} satisfies Content;

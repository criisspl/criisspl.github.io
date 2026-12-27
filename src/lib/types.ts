/** App screenshot; `src` is relative to `public/` (without the base). */
export interface Screenshot {
  src: string;
  /** Real size in pixels: the browser reserves the space before the image loads. */
  width: number;
  height: number;
  alt: string;
}

/** A real piece of code from the project, with what it demonstrates. */
export interface CodeSnippet {
  title: string;
  explanation: string;
  /** File path in the project's repo. */
  file: string;
  code: string;
}

/** Project detail page: only facts about the project itself (taken from its README). */
export interface CaseStudy {
  problem: string;
  features: string[];
  decisions: string[];
  code?: CodeSnippet[];
  /** Extra sentence above the code, if something in it needs explaining. */
  codeNote?: string;
  screenshot?: Screenshot;
}

export interface Project {
  /** Part of its page's URL: `projects/<slug>/`. */
  slug: string;
  name: string;
  description: string;
  technologies: string[];
  /** Public repo, if any; TODO placeholder if not there yet. */
  repo?: string;
  /** Android APK; relative to `public/` (without the base). */
  apk?: string;
  /** Live demo (https), if any; TODO placeholder if not published yet. */
  demo?: string;
  /** If present, the project has its own page. */
  caseStudy?: CaseStudy;
}

export interface Contact {
  label: string;
  /** Visible text (email, username…); TODO placeholder if missing. */
  value: string;
  /** Link prefix (`mailto:`, `https://github.com/`…). */
  prefix: string;
}

export interface Content {
  name: string;
  headline: string;
  about: string[];
  projects: Project[];
  contacts: Contact[];
}

import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import NotFound from "../src/ui/NotFound.svelte";
import ProjectPage from "../src/ui/ProjectPage.svelte";
import Project from "../src/ui/Project.svelte";
import type { CaseStudy, Project as ProjectData } from "../src/lib/types.ts";

const base = "/portfolio/";
const caseStudy: CaseStudy = {
  problem: "A problem",
  features: ["Does A", "Does B"],
  decisions: ["I chose C"],
  screenshot: { src: "screenshots/demo.png", width: 780, height: 1688, alt: "Demo screen" }
};
const project: ProjectData = {
  slug: "demo",
  name: "Demo",
  description: "A sample",
  technologies: ["Svelte", "TypeScript"],
  repo: "https://example.dev"
};

describe("Project.svelte", () => {
  it("shows name, description and technologies", () => {
    const { body } = render(Project, { props: { project, base } });
    expect(body).toContain("Demo");
    expect(body).toContain("A sample");
    expect(body).toContain("<li");
    expect(body).toContain('aria-label="Technologies"');
    expect(body).toContain("TypeScript");
  });

  it("links only when there is a real https URL", () => {
    const linked = render(Project, { props: { project, base } }).body;
    expect(linked).toContain('href="https://example.dev"');
    expect(linked).toContain('target="_blank"');
    expect(linked).toContain('rel="noopener noreferrer"');
    expect(linked).toMatch(/>Code<span class="sr"> for Demo, on GitHub</);
    const pending = render(Project, {
      props: { project: { ...project, repo: "TODO: link" }, base }
    }).body;
    expect(pending).not.toContain("<a ");
    expect(pending).toContain("data-placeholder");
  });

  it("links the live demo when there is one, before GitHub", () => {
    const { body } = render(Project, {
      props: { project: { ...project, demo: "https://demo.example.dev" }, base }
    });
    expect(body).toContain('href="https://demo.example.dev"');
    expect(body).toMatch(/>Live demo<span class="sr"> of Demo</);
    expect(body.indexOf("demo.example.dev")).toBeLessThan(body.indexOf('href="https://example.dev"'));
  });

  it.each([undefined, "http://demo.example.dev", "TODO: demo"])(
    "does not link the demo if it is %s",
    (demo) => {
      const { body } = render(Project, { props: { project: { ...project, demo }, base } });
      expect(body).not.toContain("Live demo");
    }
  );

  it("links to its case study only if it has one", () => {
    const withCase = render(Project, { props: { project: { ...project, caseStudy }, base } }).body;
    expect(withCase).toContain('href="/portfolio/projects/demo/"');
    expect(withCase).toMatch(/>Case study<span class="sr"> of Demo</);
    expect(render(Project, { props: { project, base } }).body).not.toContain("/projects/");
  });

  it("with an APK and no repo offers only the download", () => {
    const { body } = render(Project, {
      props: { project: { ...project, repo: undefined, apk: "apk/demo.apk" }, base }
    });
    expect(body).toContain('href="/portfolio/apk/demo.apk" download');
    expect(body).toMatch(/>Android APK<span class="sr"> for Demo</);
    expect(body).not.toContain("on GitHub");
    expect(body).not.toContain("data-placeholder");
  });

  it("does not link a javascript: URL", () => {
    const { body } = render(Project, {
      props: { project: { ...project, repo: "javascript:alert(1)" }, base }
    });
    expect(body).not.toContain("href=");
  });

  it("escapes HTML in the content", () => {
    const { body } = render(Project, {
      props: { project: { ...project, description: "<img src=x>" }, base }
    });
    expect(body).not.toContain("<img");
  });
});

describe("ProjectPage.svelte", () => {
  const complete = { ...project, demo: "https://demo.example.dev", caseStudy };

  it("has one h1, the case study sections and a way back to the projects", () => {
    const { body } = render(ProjectPage, { props: { project: complete, base } });
    expect(body.match(/<h1/g)).toHaveLength(1);
    for (const title of ["The problem", "What it does", "Key decisions", "Stack"])
      expect(body).toContain(title);
    for (const text of ["A problem", "Does A", "Does B", "I chose C", "TypeScript"])
      expect(body).toContain(text);
    expect(body).toContain('href="/portfolio/#projects"');
  });

  it("links the demo and the code, and shows the screenshot", () => {
    const { body } = render(ProjectPage, { props: { project: complete, base } });
    expect(body).toContain('href="https://demo.example.dev"');
    expect(body).toContain('href="https://example.dev"');
    expect(body).toContain('src="/portfolio/screenshots/demo.png"');
    expect(body).toContain('alt="Demo screen"');
  });

  it("offers the APK and shows the code, escaped, without linking to the repo", () => {
    const code = [{ title: "One", explanation: "What it does", file: "src/a.ts", code: "a < b" }];
    const { body } = render(ProjectPage, {
      props: {
        project: { ...complete, repo: undefined, apk: "apk/demo.apk", caseStudy: { ...caseStudy, code } },
        base
      }
    });
    expect(body).toContain('href="/portfolio/apk/demo.apk" download');
    expect(body).toContain("Code highlights");
    expect(body).toContain("a &lt; b");
    expect(body).not.toContain("on GitHub");
  });

  it("adds the note about the code only to the project that has one", () => {
    const code = [{ title: "One", explanation: "What it does", file: "src/a.ts", code: "a" }];
    const page = (codeNote?: string) =>
      render(ProjectPage, {
        props: { project: { ...complete, caseStudy: { ...caseStudy, code, codeNote } }, base }
      }).body.replace(/<!--.*?-->/g, "");
    expect(page("Names in Spanish.")).toContain(">Real excerpts from the project. Names in Spanish.</p>");
    expect(page()).toContain(">Real excerpts from the project.</p>");
  });

  it("leaves no gaps without a demo or screenshot", () => {
    const { body } = render(ProjectPage, {
      props: { project: { ...project, caseStudy: { ...caseStudy, screenshot: undefined } }, base }
    });
    expect(body).not.toContain("<img");
    expect(body).not.toContain("live demo");
  });
});

describe("NotFound.svelte", () => {
  it("has an h1 and links to home", () => {
    const { body } = render(NotFound, { props: { base: "/portfolio/" } });
    expect(body).toContain("<h1");
    expect(body).toContain('href="/portfolio/"');
  });
});

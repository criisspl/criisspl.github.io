import { mount } from "svelte";
import "./ds/styles.css";
import App from "./App.svelte";
import { content } from "./data/content.ts";
import { projectTitle } from "./lib/metadata.ts";
import { isHome, slugFromPath } from "./lib/route.ts";
import NotFound from "./ui/NotFound.svelte";
import ProjectPage from "./ui/ProjectPage.svelte";

const base = import.meta.env.BASE_URL;
const target = document.getElementById("app");
if (!target) throw new Error("Missing #app element in index.html");

// Each project page is prerendered at projects/<slug>/; GitHub Pages serves 404.html (a copy of
// index.html) for unknown paths.
if (isHome(location.pathname, base)) {
  // The build leaves the home page prerendered (useful without JS). It is replaced with the live version: `hydrate`
  // raises `hydration_mismatch` in the production build (not in dev), so it's mounted from scratch.
  target.replaceChildren();
  mount(App, { target });
} else {
  const slug = slugFromPath(location.pathname, base);
  const project = content.projects.find((p) => p.slug === slug && p.caseStudy);
  target.replaceChildren(); // prerendered (project page) or, on the 404, the home page
  if (project) {
    document.title = projectTitle(project, content);
    mount(ProjectPage, { target, props: { project, home: base } });
  } else {
    document.title = "Page not found";
    mount(NotFound, { target, props: { home: base } });
  }
}

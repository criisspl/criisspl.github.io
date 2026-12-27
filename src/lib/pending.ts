import { isPlaceholder } from "./placeholders.ts";
import type { Content } from "./types.ts";

/** Readable paths (`projects[0].repo`…) of the text fields that are still placeholders. */
export function listPending(content: Content): string[] {
  const pending: string[] = [];
  const check = (path: string, text: string): void => {
    if (isPlaceholder(text)) pending.push(path);
  };

  check("name", content.name);
  check("headline", content.headline);
  content.about.forEach((paragraph, i) => check(`about[${i}]`, paragraph));
  content.projects.forEach((project, i) => {
    check(`projects[${i}].name`, project.name);
    check(`projects[${i}].description`, project.description);
    if (project.repo) check(`projects[${i}].repo`, project.repo);
    if (project.demo !== undefined) check(`projects[${i}].demo`, project.demo);
    if (project.caseStudy) {
      const { caseStudy } = project;
      check(`projects[${i}].caseStudy.problem`, caseStudy.problem);
      caseStudy.features.forEach((text, j) => check(`projects[${i}].caseStudy.features[${j}]`, text));
      caseStudy.code?.forEach((f, j) => {
        check(`projects[${i}].caseStudy.code[${j}].title`, f.title);
        check(`projects[${i}].caseStudy.code[${j}].explanation`, f.explanation);
      });
      if (caseStudy.codeNote) check(`projects[${i}].caseStudy.codeNote`, caseStudy.codeNote);
      caseStudy.decisions.forEach((text, j) => check(`projects[${i}].caseStudy.decisions[${j}]`, text));
    }
    project.technologies.forEach((technology, j) => check(`projects[${i}].technologies[${j}]`, technology));
  });
  content.contacts.forEach((contact, i) => {
    check(`contacts[${i}].label`, contact.label);
    check(`contacts[${i}].value`, contact.value);
  });

  return pending;
}

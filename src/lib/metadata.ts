import { isPlaceholder } from "./placeholders.ts";
import type { Content, Project } from "./types.ts";

const GENERIC_TITLE = "Portfolio";
const GENERIC_DESCRIPTION = "Personal portfolio: about me, projects and contact.";

/** Tab title: the real name, or a generic one while it's a placeholder. */
export function titleOf(content: Pick<Content, "name">): string {
  return isPlaceholder(content.name) ? GENERIC_TITLE : `${content.name} · Portfolio`;
}

/** Description for search engines: the real headline, or a generic one while it's a placeholder. */
export function descriptionOf(content: Pick<Content, "headline">): string {
  return isPlaceholder(content.headline) ? GENERIC_DESCRIPTION : content.headline;
}

/** Tab title of a project's page. */
export function projectTitle(project: Pick<Project, "name">, content: Pick<Content, "name">): string {
  return isPlaceholder(content.name) ? project.name : `${project.name} · ${content.name}`;
}

/** Escapes text for use inside an HTML attribute or element. */
export function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

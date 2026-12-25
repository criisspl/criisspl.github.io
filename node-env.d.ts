// Only what the configs (playwright.config.ts) use, to avoid adding @types/node.
declare const process: { env: Record<string, string | undefined> };

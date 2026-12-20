import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projectSchema = z.object({
  title: z.string(),
  tagline: z.string(),
  repo: z.string().url(),
  status: z.enum(["active", "early", "toolkit"]).default("active"),
  version: z.string().optional(),
  doi: z.string().optional(),
  language: z.string().default("Python"),
  topics: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  order: z.number().default(99),
  tests: z.number().optional(),
});

const noteSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  summary: z.string(),
  lang: z.string().default("en"),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: projectSchema,
});
const projectsZh = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects-zh" }),
  schema: projectSchema,
});
const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: noteSchema,
});
const notesZh = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes-zh" }),
  schema: noteSchema,
});

export const collections = { projects, projectsZh, notes, notesZh };

import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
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
  }),
});

export const collections = { projects };

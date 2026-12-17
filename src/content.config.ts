import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const linkSchema = z.object({
    label: z.string(),
    url: z.string().url(),
});

const baseSchema = z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    dateLabel: z.string().optional(),
    tags: z.array(z.string()).default([]),
    links: z.array(linkSchema).default([]),
    note: z.string().optional(),
    draft: z.boolean().default(false),
});

const projects = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
    schema: baseSchema,
});

const writeups = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/writeups" }),
    schema: baseSchema,
});

export const collections = { projects, writeups };

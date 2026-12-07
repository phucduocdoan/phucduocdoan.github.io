import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const figure = z.object({
  src: z.string(),
  width: z.number(),
  height: z.number(),
  alt: z.string(),
  caption: z.string(),
});

// One YAML file per case. This file is the single source for the case page,
// its row on Home, its SEO text and its OG image.
const cases = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/cases' }),
  schema: z.object({
    order: z.number(), // order of the rows on Home
    short: z.string(), // breadcrumb name
    title: z.string(), // page h1 and <title>
    rowTitle: z.string().optional(), // title on the Home row, when it differs from the h1
    description: z.string(), // meta description
    row: z.object({ summary: z.string(), project: z.string(), part: z.string(), measured: z.string() }),
    sub: z.string(), // subhead under the h1
    spec: z.object({ type: z.string(), stack: z.string(), measured: z.string(), status: z.string() }),
    repo: z.url().optional(), // public code, linked in the closing line
    cover: figure, // Home row image and top image of the page (unless there is a video)
    og: z.string().regex(/^\/og\/[a-z0-9-]+\.png$/), // 1200x630 crop, /og/<slug>.png
    video: z.object({ src: z.string(), poster: z.string(), width: z.number(), height: z.number(), caption: z.string() }).optional(),
    problem: z.string(),
    built: z.array(z.string()), // numbered list
    figures: z.array(figure).default([]),
    credit: z.object({ text: z.string(), link: z.string(), href: z.url(), license: z.string(), licenseHref: z.url() }).optional(), // attribution line under the figures
    results: z.object({
      heading: z.string().optional(), // h2 above the lead; default "Benchmark"
      lead: z.string().optional(), // line above the table; when set, the table shows right under the spec strip
      table: z.object({ head: z.array(z.string()), rows: z.array(z.array(z.string())) }).optional(),
      basis: z.array(z.string()), // how it was measured, and its limits
    }),
    mine: z.array(z.string()), // my part
    cta: z.string(), // question that opens the closing line
  }),
});

export const collections = { cases };

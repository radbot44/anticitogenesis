import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cases = defineCollection({
  loader: glob({ base: './src/content/cases', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    caseId: z.string(),
    citoId: z.string(),
    ledgerSlug: z.string(),
    wikipediaArticle: z.string(),
    verdict: z.enum(['CERTIFIED_CITOGENESIS', 'CIRCULAR_TEXTUAL_ECHO', 'STAGE_1_OPEN_ECHO', 'NEEDS_REVIEW',
      'TRAP_F_PARTIAL_OR_DRIFTED_REF', 'TRAP_A_ANACHRONISTIC_CITE']),
    pubDate: z.coerce.date(),
    author: z.string().default('Joshua Callahan'),
    summary: z.string(),
  }),
});

export const collections = { cases };

import { defineConfig } from 'astro/config';
import { validateSite } from './scripts/validate-site.mjs';

const siteUrl = process.env.SITE_URL || 'https://anticitogenesis.jjcallah.workers.dev';

function anticitogenesisBuildGate() {
  return {
    name: 'anticitogenesis-schema-and-invariant-gate',
    hooks: {
      'astro:build:start': () => {
        const result = validateSite();
        if (!result.ok) {
          const msg = result.errors.map((e) => `  - ${e}`).join('\n');
          throw new Error(`Anticitogenesis pre-build gate failed (${result.errors.length} error(s)):\n${msg}`);
        }
        console.log(
          `[Anticitogenesis Gate] Verified ${result.stats.monographs} case monographs, ${result.stats.packEntries} pack entries (${result.stats.circularFindings} circular/citogenesis findings, ${result.stats.negativeControls} negative controls).`
        );
      },
    },
  };
}

export default defineConfig({
  site: siteUrl,
  output: 'static',
  integrations: [anticitogenesisBuildGate()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});

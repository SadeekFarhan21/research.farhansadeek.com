// Builds the search index the /search/ page reads, after `astro build`.
// Projects and writing let Pagefind read their built pages, one post per
// page. Here a page holds a whole list, so each paper and each reading entry
// is given to Pagefind as its own record instead: a search finds the paper,
// not just "Home". Writes dist/pagefind (deployed) and public/pagefind (for
// `pnpm dev`, gitignored).
import { cp, rm } from "node:fs/promises";
import * as pagefind from "pagefind";
import { papers, readings } from "../src/data/papers.js";

// Join the parts as sentences, without doubling a full stop already there
const sentences = (...parts) =>
  parts
    .filter(Boolean)
    .map((part) => (/[.!?]$/.test(part) ? part : `${part}.`))
    .join(" ");

const records = [
  // A paper opens on its own site, as its title on the home page does
  ...papers.map((paper) => ({
    url: paper.href,
    meta: { title: paper.title },
    content: sentences(
      paper.title,
      paper.summary,
      ["Farhan Sadeek", paper.coauthors].filter(Boolean).join(", "),
    ),
  })),
  // A reading entry opens on its place in the reading list
  ...readings.map((reading) => ({
    url: `/papers/#${reading.id}`,
    meta: { title: reading.title },
    content: sentences(reading.title, reading.authors, reading.venue, ...reading.notes),
  })),
];

const { index, errors: createErrors } = await pagefind.createIndex();
if (!index) throw new Error(`Pagefind: ${createErrors.join(", ")}`);

for (const record of records) {
  const { errors } = await index.addCustomRecord({ ...record, language: "en" });
  if (errors.length) throw new Error(`Pagefind, ${record.url}: ${errors.join(", ")}`);
}

const { errors: writeErrors } = await index.writeFiles({ outputPath: "dist/pagefind" });
if (writeErrors.length) throw new Error(`Pagefind: ${writeErrors.join(", ")}`);
await pagefind.close();

await rm("public/pagefind", { recursive: true, force: true });
await cp("dist/pagefind", "public/pagefind", { recursive: true });
console.log(`Search index: ${records.length} records in dist/pagefind`);

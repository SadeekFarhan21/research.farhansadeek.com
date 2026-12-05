// The site's two lists, read by the pages (index.astro, papers/index.astro)
// and by scripts/search-index.mjs, so a paper added here is listed and
// searchable at once. Plain JS so the index script can import it in Node.

/**
 * My papers, newest first. `href` is the paper's own site, `paper` the PDF
 * or abstract; `coauthors` follows my name ("" when I wrote it alone).
 */
export const papers = [
  {
    title: "Learnable Path-Complex Features and Unified Path–Cellular Message Passing for Link Prediction",
    href: "https://pcn.farhansadeek.com/",
    paper: "https://www.alphaxiv.org/abs/2611.path-complex-cellular-message-passing",
    coauthors: "Sie Hendrata Dharmawan, and Peter Chin",
    date: "2026-05-22",
    summary:
      "We introduce position-aware learnable initialization for path-complex cells and a unified path–cellular complex for link prediction, combining path- and ring-based message passing.",
  },
  {
    title: "Simultaneous Illumination Normalization and Sparse Image Compression via Unfolded Recovery",
    href: "https://snr.farhansadeek.com/",
    paper: "https://openreview.net/pdf?id=KTNxm4pCZg",
    coauthors: "",
    date: "2026-05-24",
    summary:
      "The joint inverse-problem pipeline combines illumination normalization and sparse image compression, outperforming sequential recovery by up to 4.7 dB on textured scenes.",
  },
];

/**
 * Papers I've read, newest first. The id becomes the link (/papers/#id);
 * notes are one string per paragraph, and an entry with no notes shows none.
 */
export const readings = [
  {
    id: "transformer-circuits",
    title: "A Mathematical Framework for Transformer Circuits",
    href: "https://transformer-circuits.pub/2021/framework/index.html",
    authors: "Nelson Elhage, Neel Nanda, Catherine Olsson, et al.",
    venue: "Transformer Circuits Thread, 2021",
    notes: [],
  },
  {
    id: "attention-is-all-you-need",
    title: "Attention Is All You Need",
    href: "https://arxiv.org/abs/1706.03762",
    authors:
      "Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia Polosukhin",
    venue: "NeurIPS 2017",
    notes: [],
  },
];

export interface NewsEntry {
  date: string;
  tag?: string;
  html: string;
}

export const newsItems: NewsEntry[] = [
  {
    date: 'Nov 2026',
    tag: '[arXiv]',
    html: 'New preprint released: <a href="https://arxiv.org/abs/2611.40264" target="_blank" rel="noopener noreferrer">PrefixChain: Compact Prefix Caching for Hybrid LLMs</a>.',
  },
  {
    date: 'Sep 2026',
    tag: '[ICLR\'27]',
    html: 'Our paper <a href="https://arxiv.org/abs/2609.35139" target="_blank" rel="noopener noreferrer">CacheRepair: Learning to Repair Cross-Chunk Context in RAG for KV Cache Fusion</a> is accepted to <strong>ICLR 2027</strong>!',
  },
  {
    date: 'Aug 2025',
    tag: '[New Start]',
    html: 'Started my Ph.D. journey at <a href="https://www.aiotlab.org/" target="_blank" rel="noopener noreferrer">AIoT Lab, CUHK</a>!',
  },
  {
    date: 'Jun 2025',
    tag: '[Award]',
    html: 'Graduated from Zhejiang University and honored as an <strong>Outstanding Graduate of Zhejiang University</strong>.',
  },
  {
    date: 'May 2025',
    tag: '[arXiv]',
    html: 'Released our preprint <a href="https://arxiv.org/abs/2505.01743" target="_blank" rel="noopener noreferrer">An LLM-Empowered Low-Resolution Vision System for On-Device Human Behavior Understanding</a> on arXiv.',
  },
];

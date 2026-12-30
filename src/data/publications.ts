export interface Author {
  name: string;
  isSelf?: boolean;
  url?: string;
}

export interface Publication {
  id: string;
  year: number;
  selected?: boolean;
  badge: string;
  isPreprint?: boolean;
  title: string;
  authors: Author[];
  venue: string;
  preview?: string; // Optional path under /images/papers/...
  arxiv?: string;
  pdf?: string;
  code?: string;
  website?: string;
  abstract: string;
  bibtex: string;
}

const ADVISOR_URLS: Record<string, string> = {
  'Zhenyu Yan': 'https://yanzhenyu.com/',
  'Guoliang Xing': 'https://www.ie.cuhk.edu.hk/people/guoliang-xing/',
};

function makeAuthors(names: string[]): Author[] {
  return names.map((name) => ({
    name,
    isSelf: name === 'Yeerzhati Abudunuer',
    url: ADVISOR_URLS[name],
  }));
}

export const publications: Publication[] = [
  {
    id: 'cacherepair-2027',
    year: 2027,
    selected: true,
    badge: 'ICLR 2027',
    title: 'CacheRepair: Learning to Repair Cross-Chunk Context in RAG for KV Cache Fusion',
    authors: makeAuthors([
      'Genglin Wang',
      'Wangsong Yin',
      'Yeerzhati Abudunuer',
      'Haoxuan Xu',
      'Guoliang Xing',
      'Zhenyu Yan',
    ]),
    venue: 'The 15th International Conference on Learning Representations (ICLR 2027) · arXiv:2609.35139',
    arxiv: 'https://arxiv.org/abs/2609.35139',
    pdf: 'https://arxiv.org/pdf/2609.35139',
    abstract:
      'Multi-document retrieval-augmented generation (RAG) requires a language model to process multiple retrieved text chunks before answering a question. Precomputing each chunk\'s KV cache independently and concatenating the caches when the chunks are retrieved can accelerate this step. However, the assembled cache lacks cross-chunk attention information, reducing answer quality. Selective recomputation methods recover the missing cross-chunk context by rerunning the target LLM on selected tokens, incurring substantial online computation. We introduce CacheRepair, a lightweight network that learns the difference between independently computed KV caches and those produced by processing the chunks together. Across three target LLMs and four downstream datasets, CacheRepair achieves 1.69–4.61× speedups in median TTFT over full prefill and improves mean F1 by 2.1–26.1 percentage points over direct cache reuse.',
    bibtex: `@inproceedings{wang2027cacherepair,
  title     = {CacheRepair: Learning to Repair Cross-Chunk Context in RAG for KV Cache Fusion},
  author    = {Wang, Genglin and Yin, Wangsong and Abudunuer, Yeerzhati and Xu, Haoxuan and Xing, Guoliang and Yan, Zhenyu},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027},
  eprint    = {2609.35139},
  archivePrefix = {arXiv}
}`,
  },
  {
    id: 'prefixchain-2026',
    year: 2026,
    selected: true,
    badge: 'arXiv 2026',
    isPreprint: true,
    title: 'PrefixChain: Compact Prefix Caching for Hybrid LLMs',
    authors: makeAuthors([
      'Genglin Wang',
      'Wangsong Yin',
      'Liekang Zeng',
      'Yeerzhati Abudunuer',
      'Haoxuan Xu',
      'Zhenyu Yan',
      'Guoliang Xing',
    ]),
    venue: 'arXiv preprint arXiv:2611.40264, 2026',
    arxiv: 'https://arxiv.org/abs/2611.40264',
    pdf: 'https://arxiv.org/pdf/2611.40264',
    abstract:
      'Hybrid LLMs combine linear attention with full attention to bound memory growth during long-context inference. Each linear-attention layer summarizes token history in a fixed-size recurrent state instead of a growing KV cache. However, this design creates a severe capacity bottleneck for prefix caching because recurrent states are overwritten in place. We introduce PrefixChain, a compact prefix caching system for hybrid LLMs inspired by inter-frame video coding. PrefixChain organizes checkpoints into closed-loop chains of anchor I-states and low-rank residual P-states, pipelines layer-grouped encoding asynchronously, and reconstructs multi-step chains in a single fused GPU kernel. Across three hybrid LLMs and four workloads, PrefixChain shrinks checkpoints by 31.3× to 55.7× with negligible quality loss and reduces mean TTFT by up to 5.03× over SGLang, vLLM, and Marconi.',
    bibtex: `@article{wang2026prefixchain,
  title   = {PrefixChain: Compact Prefix Caching for Hybrid LLMs},
  author  = {Wang, Genglin and Yin, Wangsong and Zeng, Liekang and Abudunuer, Yeerzhati and Xu, Haoxuan and Yan, Zhenyu and Xing, Guoliang},
  journal = {arXiv preprint arXiv:2611.40264},
  year    = {2026}
}`,
  },
  {
    id: 'llambda-2025',
    year: 2025,
    selected: true,
    badge: 'arXiv 2025',
    isPreprint: true,
    title: 'An LLM-Empowered Low-Resolution Vision System for On-Device Human Behavior Understanding',
    authors: makeAuthors([
      'Siyang Jiang',
      'Bufang Yang',
      'Lilin Xu',
      'Mu Yuan',
      'Yeerzhati Abudunuer',
      'Kaiwei Liu',
      'Liekang Zeng',
      'Hongkai Chen',
      'Zhenyu Yan',
      'Xiaofan Jiang',
      'Guoliang Xing',
    ]),
    venue: 'arXiv preprint arXiv:2505.01743, 2025',
    arxiv: 'https://arxiv.org/abs/2505.01743',
    pdf: 'https://arxiv.org/pdf/2505.01743',
    abstract:
      'Large Vision Language Models (LVLMs) offer the potential to generate rich descriptions for on-device human behavior understanding (HBU) in low-resolution vision systems such as depth, thermal, and infrared sensors. However, existing LVLMs are primarily designed for high-resolution RGB inputs and struggle with low-resolution sensor data. We propose Llambda, a labor-saving framework that leverages limited labeled data and abundant unlabeled data via a Contrastive-Oriented Data Labeler and a Physical-Knowledge Guided Captioner to generate high-quality video captions, followed by LoRA-based efficient fine-tuning for on-device deployability. Evaluated on a region-scale testbed and three low-resolution datasets, Llambda outperforms state-of-the-art LVLM baselines by up to 40.03% on average BERTScore.',
    bibtex: `@article{jiang2025llambda,
  title   = {An LLM-Empowered Low-Resolution Vision System for On-Device Human Behavior Understanding},
  author  = {Jiang, Siyang and Yang, Bufang and Xu, Lilin and Yuan, Mu and Abudunuer, Yeerzhati and Liu, Kaiwei and Zeng, Liekang and Chen, Hongkai and Yan, Zhenyu and Jiang, Xiaofan and Xing, Guoliang},
  journal = {arXiv preprint arXiv:2505.01743},
  year    = {2025}
}`,
  },
];

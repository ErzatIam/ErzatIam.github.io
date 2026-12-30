export interface CvEntry {
  period: string;
  location?: string;
  title: string;
  organization: string;
  organizationHtml?: string;
  bullets?: string[];
}

export interface CvAward {
  year: string;
  title: string;
  detail?: string;
}

export const cvData = {
  pdfPath: '/pdf/Erzat_CV.pdf',
  basics: [
    { key: 'Name', value: 'Yeerzhati Abudunuer (Erzat Abdnur)' },
    { key: 'Position', value: 'Ph.D. Student, Department of Information Engineering, CUHK' },
    {
      key: 'Research',
      value: 'On-Device LLM Inference Optimization, KV Cache Management, Operator Fusion, Memory Management, Mobile SoC Acceleration',
    },
    { key: 'Email', value: 'ErzatAbdnur@gmail.com', href: 'mailto:ErzatAbdnur@gmail.com' },
    { key: 'Location', value: 'Hong Kong SAR, China' },
  ],
  education: [
    {
      period: '2025 – Present',
      location: 'Hong Kong SAR, China',
      title: 'Ph.D. in Information Engineering',
      organization: 'The Chinese University of Hong Kong (CUHK)',
      organizationHtml:
        '<a href="https://www.ie.cuhk.edu.hk/" target="_blank" rel="noopener noreferrer">Department of Information Engineering, CUHK</a> · <a href="https://www.aiotlab.org/" target="_blank" rel="noopener noreferrer">AIoT Lab</a>',
      bullets: [
        'Advised by Prof. Zhenyu Yan and Prof. Guoliang Xing.',
        'Focusing on efficient LLM inference, KV cache management, operator fusion, memory management, and heterogeneous edge acceleration.',
      ],
    },
    {
      period: '2021 – 2025',
      location: 'Hangzhou, China',
      title: 'B.E. in Automation',
      organization: 'College of Control Science and Engineering, Zhejiang University',
      bullets: ['GPA: 3.93 / 4.0 · Ranking: 33 / 121 (Top 27%).'],
    },
  ] as CvEntry[],
  awards: [
    { year: '2025', title: 'Outstanding Graduates of Zhejiang University' },
    { year: '2022, 2023', title: 'Third-Class Scholarship, Zhejiang University' },
    { year: '2022', title: 'Zhejiang Provincial Government Scholarship' },
    { year: '2022', title: 'Second Prize, Zhongwang Cup Industrial Innovation Competition' },
  ] as CvAward[],
};

export interface ProfileData {
  firstName: string;
  lastName: string;
  alias?: string;
  subtitleHtml: string;
  metaDescription: string;
  avatar: string;
  addressLines: string[];
  email: string;
  github: string;
  scholar: string;
  linkedin: string;
  contactNote: string;
  lastUpdated: string;
  bioParagraphsHtml: string[];
}

export const profile: ProfileData = {
  firstName: 'Yeerzhati',
  lastName: 'Abudunuer',
  alias: 'Erzat Abdnur',
  subtitleHtml:
    'Ph.D. Student · <a href="https://www.aiotlab.org/" target="_blank" rel="noopener noreferrer">AIoT Lab</a>, <a href="https://www.ie.cuhk.edu.hk/" target="_blank" rel="noopener noreferrer">The Chinese University of Hong Kong (CUHK)</a>',
  metaDescription:
    'Yeerzhati Abudunuer (Erzat Abdnur) — Ph.D. student at CUHK working on on-device LLM inference optimization, KV cache management, operator fusion, and mobile SoC acceleration.',
  avatar: '/images/avatar.jpg',
  addressLines: ['AIoT Lab, Dept. of IE, CUHK', 'Hong Kong SAR, China'],
  email: 'ErzatAbdnur@gmail.com',
  github: 'https://github.com/ErzatIam',
  scholar: 'https://scholar.google.com/citations?user=64EqKCMAAAAJ',
  linkedin: 'https://www.linkedin.com/in/yeerzhati-abudunuer-544102311/',
  contactNote: 'Feel free to reach out via email : )',
  lastUpdated: 'December 2026',
  bioParagraphsHtml: [
    'I am a Ph.D. student in the <a href="https://www.ie.cuhk.edu.hk/" target="_blank" rel="noopener noreferrer">Department of Information Engineering</a> at <a href="https://www.cuhk.edu.hk/" target="_blank" rel="noopener noreferrer">The Chinese University of Hong Kong (CUHK)</a>, conducting research in the <a href="https://www.aiotlab.org/" target="_blank" rel="noopener noreferrer">AIoT Lab</a> under the supervision of Prof. <a href="https://yanzhenyu.com/" target="_blank" rel="noopener noreferrer">Zhenyu Yan</a> and Prof. <a href="https://www.ie.cuhk.edu.hk/people/guoliang-xing/" target="_blank" rel="noopener noreferrer">Guoliang Xing</a>. Previously, I received my B.E. in Automation from the College of Control Science and Engineering, <a href="https://www.zju.edu.cn/english/" target="_blank" rel="noopener noreferrer">Zhejiang University</a> in 2025, where I was fortunate to be advised by Prof. <a href="https://person.zju.edu.cn/gucj" target="_blank" rel="noopener noreferrer">Chaojie Gu</a> and Prof. <a href="https://person.zju.edu.cn/zhangyu/" target="_blank" rel="noopener noreferrer">Yu Zhang</a>.',
    'My research focuses on <strong>on-device large language model (LLM) inference optimization</strong>, with particular interests in <strong>KV cache management</strong>, <strong>operator fusion</strong>, <strong>memory management</strong>, and <strong>heterogeneous acceleration on mobile SoCs</strong>.',
  ],
};

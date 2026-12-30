// Todo o conteúdo editável do site fica aqui.

export const profile = {
  name: 'Emanuel Gomes',
  firstName: 'Emanuel',
  role: 'Chapter Quality Engineering Lead',
  company: 'RPE',
  companyFull: 'RPE, Retail Payment Ecosystem',
  city: 'João Pessoa, PB',
  tagline:
    'Emanuel Gomes lidera o chapter de Quality Engineering da RPE, em João Pessoa. Estratégia de qualidade, automação de testes, métricas e desenvolvimento de pessoas de QA.',
  // As duas linhas do título da home, no mesmo arranjo do logo vertical.
  manifesto: ['Qualidade não é uma fase.', 'É hábito do time inteiro.'],
  intro:
    'Lidero o chapter de Quality Engineering da RPE. Conecto squads, práticas e dados para que o risco apareça cedo, o trabalho repetitivo vire automação e cada entrega chegue em produção com confiança.',
  email: 'emanuelgomesqa@gmail.com',
  github: 'emanuelgomesqa',
};

export const social = [
  { label: 'LinkedIn', handle: '/in/emanuelgomesqa', href: 'https://www.linkedin.com/in/emanuelgomesqa/' },
  { label: 'GitHub', handle: '@emanuelgomesqa', href: 'https://github.com/emanuelgomesqa' },
  { label: 'Medium', handle: '@emanuelgomesqa', href: 'https://medium.com/@emanuelgomesqa' },
  { label: 'Credly', handle: 'emanuelgomesqa', href: 'https://www.credly.com/users/emanuelgomesqa' },
];

export const nav = [
  { label: 'Trajetória', path: 'trajetoria', href: '/trajetoria/', sub: 'De trainee a líder de chapter, e a formação por trás.' },
  { label: 'Certificações', path: 'certificacoes', href: '/certificacoes/', sub: 'Cada uma com link para a credencial original.' },
  { label: 'Projetos', path: 'projetos', href: '/projetos/', sub: 'O que está no meu GitHub agora.' },
  { label: 'Artigos', path: 'artigos', href: '/artigos/', sub: 'O que aprendi liderando qualidade.' },
];

// Temas dos artigos (o código vai no campo "pillar" de cada .md).
export const pillars = [
  { code: 'AT', name: 'Automação de Testes' },
  { code: 'IA', name: 'IA & Agentes' },
  { code: 'LD', name: 'Liderança de QA' },
  { code: 'QA', name: 'Qualidade de Software' },
  { code: 'AG', name: 'Agilidade' },
  { code: 'PR', name: 'Processos & Engenharia' },
];

// Frentes do chapter de Quality Engineering.
export const chapter = [
  { name: 'Pessoas', text: 'Carreira, mentoria técnica, feedback contínuo e um onboarding que deixa quem chega produtivo em dias, não em semanas.' },
  { name: 'Práticas', text: 'Estratégia de testes, definição de pronto e critérios de qualidade compartilhados entre as squads.' },
  { name: 'Ferramentas', text: 'Frameworks, boilerplates e pipelines reaproveitáveis, para nenhuma squad reinventar a automação.' },
  { name: 'Métricas', text: 'KPIs e OKRs de qualidade comparáveis entre times, para decidir com dado e não com impressão.' },
];

// Métricas que acompanho, escritas como asserções.
export const assertions = [
  { code: 'expect(defectLeakage.critical).toBe(0)', text: 'Nenhum bug crítico escapando para produção' },
  { code: 'expect(e2eCoverage.checkout).toBeGreaterThan(0.85)', text: 'Cobertura E2E no fluxo principal de conversão' },
  { code: 'expect(flakyRate).toBeLessThan(0.02)', text: 'Suíte confiável, sem falso alarme' },
  { code: 'expect(suiteDuration).toBeLessThan(budget)', text: 'Feedback rápido no pipeline' },
  { code: 'expect(mttr).toBeDecreasing()', text: 'Tempo de recuperação caindo a cada ciclo' },
  { code: 'expect(automationROI).toBePositive()', text: 'Automação que se paga' },
];

export const stack = [
  {
    name: 'Automação',
    text: 'E2E web, BDD com o negócio e carga nas APIs críticas.',
    tools: ['Playwright', 'Cypress', 'Selenium', 'Robot Framework', 'Cucumber', 'JUnit 5', 'RestAssured', 'k6'],
  },
  {
    name: 'API e mocks',
    text: 'Contratos, mocks de dependências e investigação de logs.',
    tools: ['Postman', 'Apidog', 'Insomnia', 'Swagger', 'sMockin', 'Pipedream', 'ELK'],
  },
  {
    name: 'CI/CD e infra',
    text: 'Testes a cada push, em ambientes reproduzíveis.',
    tools: ['GitHub Actions', 'GitLab CI', 'Jenkins', 'Docker', 'Kubernetes', 'AWS', 'Portainer'],
  },
  {
    name: 'Linguagens e dados',
    text: 'Automação na linguagem do time, validação direto no banco.',
    tools: ['TypeScript', 'JavaScript', 'Java', 'Python', 'PHP', 'PostgreSQL', 'MySQL', 'MongoDB', 'Oracle', 'Redis', 'Supabase'],
  },
  {
    name: 'Time e IA',
    text: 'IA para acelerar cenários complexos, sempre com revisão humana.',
    tools: ['Jira', 'Confluence', 'Notion', 'ClickUp', 'Miro', 'Claude', 'ChatGPT', 'Gemini'],
  },
];

export interface Step {
  period: string;
  title: string;
  place: string;
  detail?: string;
  current?: boolean;
}

export const career: Step[] = [
  {
    period: '2026 até hoje',
    title: 'Chapter Quality Engineering Lead',
    place: 'RPE, Retail Payment Ecosystem',
    detail:
      'Lidero o chapter de Quality Engineering: estratégia de qualidade entre squads, padrões de automação, métricas compartilhadas e desenvolvimento das pessoas de QE.',
    current: true,
  },
  {
    period: 'set 2024 a 2026',
    title: 'Sr. Quality Assurance',
    place: 'RPE, Retail Payment Ecosystem',
    detail:
      'Estratégia de qualidade para o ecossistema de pagamentos: automação E2E e de API, testes de carga com k6 e métricas de qualidade acompanhadas com o time.',
  },
  { period: 'jul 2024 a set 2024', title: 'Analista de QA Pleno', place: 'Minsait' },
  {
    period: 'ago 2022 a jul 2024',
    title: 'Analista de QA Pleno III',
    place: 'CertDox',
    detail: 'Dois anos estruturando testes funcionais e automatizados de uma plataforma de documentos.',
  },
  { period: 'ago 2022 a jan 2023', title: 'Analista de QA Pleno II', place: 'Cubos Tecnologia' },
  { period: 'dez 2021 a jul 2022', title: 'Analista de QA Pleno I', place: 'Zak' },
  {
    period: 'jul 2021 a dez 2021',
    title: 'Trainee e Analista de QA Júnior',
    place: 'MJV Tecnologia e Inovação',
    detail: 'Onde tudo começou.',
  },
];

export const education: Step[] = [
  { period: 'Pós-graduação', title: 'Quality Assurance e RPA', place: 'UNIESP' },
  { period: 'Pós-graduação', title: 'Engenharia de Software', place: 'PUC Minas' },
  { period: 'Graduação', title: 'Análise e Desenvolvimento de Sistemas', place: 'UNINASSAU' },
  { period: 'Técnico', title: 'Informática', place: 'IFPB' },
];

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url: string;
  // Arquivo em public/certs/. Sem imagem, o site mostra a sigla em "mark".
  image?: string;
  mark?: string;
}

export const certifications: Certification[] = [
  {
    name: 'Scrum Foundation Professional (SFPC)',
    issuer: 'CertiProf',
    year: '2021 e 2022',
    url: 'https://www.credly.com/badges/c1ba4d9c-a489-4efa-a27c-06b3270c98a1/public_url',
    image: '/certs/sfpc.png',
  },
  {
    name: 'Fundamentos da LGPD (LGPDF)',
    issuer: 'CertiProf',
    year: '2022',
    url: 'https://www.credly.com/badges/642530fa-612b-498c-b198-c5fa1623cdd3/public_url',
    image: '/certs/lgpdf.png',
  },
  {
    name: 'Six Sigma Yellow Belt',
    issuer: '6sigmastudy',
    year: '2022',
    url: '/licenses/six_sigma_yellow_belt.pdf',
    image: '/certs/yellow-belt.png',
  },
  {
    name: 'Remote Work Professional (RWPC)',
    issuer: 'CertiProf',
    year: '2023',
    url: 'https://www.credly.com/badges/c5ff1e16-0963-44e2-a10f-7e51a1af3e81/public_url',
    image: '/certs/rwpc.png',
  },
  {
    name: 'Accredited Software Testing Fundamentals (ASTFC)',
    issuer: 'AICS',
    year: '2024',
    url: 'https://badges.parchment.com/public/assertions/08kvrbwOSEWWcL6j2TIElA',
    mark: 'ASTFC',
  },
  {
    name: 'AI Agent Manager (AIAM)',
    issuer: 'CertiProf',
    year: '2026',
    url: 'https://my.certiprof.com/certification/eyJpIjoiMTEzNTkzNTE3IiwibiI6IkVtYW51ZWwgR29tZXMgRmVycmVpcmEgZGEgU2lsdmEifQ.UkzBoXdfmsPQiZQDKG6M7o/pt-br',
    mark: 'AIAM',
  },
];

export const courses: Certification[] = [
  {
    name: 'Introduction to Generative AI',
    issuer: 'AWS Educate',
    year: '2025',
    url: 'https://www.credly.com/badges/4756a6f4-a2aa-4ddc-8419-83a4d2802c56/public_url',
    image: '/certs/aws-genai.png',
  },
  {
    name: 'Cybersecurity Awareness',
    issuer: 'CertiProf',
    year: '2025',
    url: 'https://www.credly.com/badges/6cb165a6-724c-44c9-81eb-20381d21866e/public_url',
    image: '/certs/cybersecurity-2025.png',
  },
  {
    name: 'Design Sprint',
    issuer: 'CertiProf',
    year: '2025',
    url: 'https://www.credly.com/badges/df5129bf-125f-4902-a271-11c77ef2a446/public_url',
    image: '/certs/design-sprint-2025.png',
  },
  {
    name: 'APIs e Web Services',
    issuer: 'PUC Minas',
    year: '2023, 24 horas',
    url: '/licenses/apis-e-web-services-puc-minas.pdf',
    mark: 'API',
  },
  {
    name: 'Lifelong Learning',
    issuer: 'CertiProf',
    year: '2022, 2025 e 2026',
    url: 'https://www.credly.com/badges/bc1b2a34-0f63-4f43-a57a-205676485f30/public_url',
    image: '/certs/lifelong-2026.png',
  },
];

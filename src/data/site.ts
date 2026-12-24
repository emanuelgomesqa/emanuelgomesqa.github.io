// Todo o conteúdo editável do site fica aqui.
// Itens entre [COLCHETES] são placeholders: troque pelos seus dados reais.

export const profile = {
  name: 'Emanuel Gomes',
  role: 'Chapter Lead de Qualidade',
  tagline: 'Qualidade de software como engenharia e liderança, não como fase final.',
  manifesto: ['Qualidade não é uma fase. É um hábito do ', 'time inteiro.'],
  bio: '[SUA BIO EM UMA LINHA]',
  // Coloque sua foto em public/ (ex.: /foto.jpg) e aponte aqui.
  photo: '/brand/avatar.svg',
  email: '[SEU E-MAIL]',
};

export const social = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/emanuelgomesqa' },
  // { label: 'Instagram', href: 'https://instagram.com/[SEU USUÁRIO]' },
  // { label: 'GitHub', href: 'https://github.com/emanuelgomesqa' },
  // { label: 'YouTube', href: 'https://youtube.com/@[SEU CANAL]' },
];

export const nav = [
  { n: '01', label: 'Trajetória', href: '/trajetoria/', sub: 'Carreira e formação acadêmica.' },
  { n: '02', label: 'Certificações', href: '/certificacoes/', sub: 'Comprovadas, com link da credencial.' },
  { n: '03', label: 'Projetos', href: '/projetos/', sub: 'Trabalho selecionado.' },
  { n: '04', label: 'Artigos', href: '/artigos/', sub: 'Opinião com argumento.' },
];

export const pillars = [
  { code: 'AT', name: 'Automação de Testes' },
  { code: 'IA', name: 'IA & Agentes' },
  { code: 'LD', name: 'Liderança de QA' },
  { code: 'QA', name: 'Qualidade de Software' },
  { code: 'AG', name: 'Agilidade' },
  { code: 'PR', name: 'Processos & Engenharia' },
];

export interface Step {
  period: string;
  title: string;
  place: string;
  detail?: string;
}

export const career: Step[] = [
  { period: '[ANO] – hoje', title: 'Chapter Lead de Qualidade', place: '[EMPRESA]', detail: '[O QUE VOCÊ LIDERA E ENTREGA]' },
  { period: '[PERÍODO]', title: '[CARGO ANTERIOR]', place: '[EMPRESA]', detail: '[PRINCIPAL ENTREGA]' },
  { period: '[PERÍODO]', title: '[PRIMEIRO CARGO EM QUALIDADE]', place: '[EMPRESA]', detail: '[PRINCIPAL ENTREGA]' },
];

export const education: Step[] = [
  { period: '[PERÍODO]', title: '[PÓS-GRADUAÇÃO OU MBA]', place: '[INSTITUIÇÃO]' },
  { period: '[PERÍODO]', title: '[GRADUAÇÃO]', place: '[INSTITUIÇÃO]' },
];

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

export const certifications: Certification[] = [
  { name: '[NOME DA CERTIFICAÇÃO 1]', issuer: '[EMISSOR]', year: '[ANO]' },
  { name: '[NOME DA CERTIFICAÇÃO 2]', issuer: '[EMISSOR]', year: '[ANO]' },
  { name: '[NOME DA CERTIFICAÇÃO 3]', issuer: '[EMISSOR]', year: '[ANO]' },
];

export interface Project {
  name: string;
  summary: string;
  pillar: string;
  year: string;
  url?: string;
}

export const projects: Project[] = [
  { name: '[NOME DO PROJETO 1]', summary: '[O PROBLEMA E O RESULTADO EM UMA LINHA]', pillar: '[PILAR]', year: '[ANO]' },
  { name: '[NOME DO PROJETO 2]', summary: '[O PROBLEMA E O RESULTADO EM UMA LINHA]', pillar: '[PILAR]', year: '[ANO]' },
  { name: '[NOME DO PROJETO 3]', summary: '[O PROBLEMA E O RESULTADO EM UMA LINHA]', pillar: '[PILAR]', year: '[ANO]' },
];

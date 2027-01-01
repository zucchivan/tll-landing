import { offersUrl, placementTestUrl, signInUrl } from '@/app-link'

// Only what is true of the school. Testimonials and numbers need the school's approval and the person's permission.

export const brand = { name: 'THE LANGUAGE LINK' }

export const navLinks = [
  { href: '#method', label: 'Como funciona' },
  { href: offersUrl, label: 'Cursos e preços' },
  { href: placementTestUrl, label: 'Teste de nível' },
]

export const signIn = { href: signInUrl, label: 'Entrar' }

export const hero = {
  badge: 'Escola de inglês online',
  title: 'Fale inglês com',
  titleHighlight: 'confiança',
  description: 'Aulas de inglês ao vivo, individuais ou em grupo, pensadas para os seus objetivos.',
  offers: { href: offersUrl, label: 'Ver cursos e preços' },
  test: { href: placementTestUrl, label: 'Descobrir meu nível' },
  photo: { src: '/images/big-ben-gd4042a5af-1920.jpg', alt: 'O Big Ben, em Londres' },
}

export const features = {
  badge: 'Como funciona',
  title: 'Do primeiro contato à primeira aula',
  items: [
    { title: 'Descubra seu nível', description: 'Faça o teste online gratuito. Um professor confirma o resultado na primeira conversa.', icon: 'ClipboardCheck' },
    { title: 'Escolha um curso', description: 'Veja os cursos abertos, com preços e datas, e peça uma vaga. Pedir não gera cobrança.', icon: 'BookOpen' },
    { title: 'Converse com a escola', description: 'A escola responde pelo WhatsApp para combinar o horário e a data de início.', icon: 'MessageCircle' },
  ],
}

export const cta = {
  title: 'Pronto para começar?',
  description: 'Veja os cursos abertos e peça uma vaga. A escola responde pelo WhatsApp.',
}

export const footer = {
  tagline: 'Aulas de inglês online, individuais e em grupo.',
  links: [...navLinks.slice(1), { href: signInUrl, label: 'Área do aluno' }],
  copyright: (year: number) => `© ${year} The Language Link`,
  logo: { src: '/images/logo-201.png', alt: 'The Language Link' },
}

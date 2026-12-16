const careerStart = new Date(2025, 3, 1)

function experienceParts(today = new Date()) {
  let years = today.getFullYear() - careerStart.getFullYear()
  let months = today.getMonth() - careerStart.getMonth()
  if (today.getDate() < careerStart.getDate()) months -= 1
  if (months < 0) {
    years -= 1
    months += 12
  }
  return { years: Math.max(0, years), months: Math.max(0, months) }
}

function countLabel(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

export function experienceCount(today = new Date()) {
  const { years, months } = experienceParts(today)
  if (years > 0 && months === 0) return `${years}+ years`
  if (years === 0 && months === 0) return 'less than 1 month'
  if (years === 0) return countLabel(months, 'month')
  return `${countLabel(years, 'year')} ${countLabel(months, 'month')}`
}

const yearsOfExperience = experienceCount()

export const profile = {
  name: 'Ashritha Edara',
  initials: 'AE',
  role: 'React Developer',
  headline: 'Software Engineer · React.js Developer · UI Development · TypeScript',
  summary: `I’m a front-end developer with ${yearsOfExperience} of experience building responsive React interfaces, delivering application enhancements, and supporting production applications.`,
  specialtyLabel: 'React.js & TypeScript',
  specialties: [
    'Responsive UI development',
    'Reusable components',
    'REST API integration',
  ],
  stats: [
    { value: yearsOfExperience, label: 'Experience' },
    { value: 'React + UI', label: 'Core focus' },
  ],
  email: 'ashritha2k1@gmail.com',
  linkedinLabel: 'linkedin.com/in/ashritha-edara',
  linkedinUrl: 'https://www.linkedin.com/in/ashritha-edara',
}

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const

export const projects = [
  {
    index: '01',
    kicker: 'Project 01',
    status: 'Case study',
    cover: 'Front-end development · Application support · AI-assisted development',
    title: 'IRIS Distributor Portal',
    summary:
      'A distributor management portal for onboarding, profile management, and day-to-day operations, built with AI-assisted development.',
    tags: ['React.js', 'TypeScript', 'REST APIs', 'Material UI', 'AI-assisted development'],
    featured: true,
    caseStudy: {
      company: 'WEBILEAPPS (INDIA) PRIVATE LIMITED',
      role: 'Associate Software Engineer',
      focus: 'Front-end development, API integration, and AI-assisted development',
      overview:
        'A distributor management portal for onboarding, profile management, and day-to-day operations, backed by REST API integration and AI-assisted development.',
      contributions: [
        'Built responsive React interfaces for distributor onboarding and profile management.',
        'Integrated REST APIs to load and update distributor profiles and operational data.',
        'Used AI-assisted development to deliver application enhancements for day-to-day distributor operations.',
      ],
    },
  },
  {
    index: '02',
    kicker: 'Project 02',
    status: 'Future work',
    cover: 'Reserved for the next project',
    title: 'More projects to come',
    summary: 'This space is reserved for my next case study.',
    tags: ['Future project'],
    featured: false,
  },
] as const

export const skillGroups = [
  { label: 'Frontend', items: ['React', 'JavaScript', 'TypeScript', 'Material UI'] },
  { label: 'AI', items: ['Prompt engineering', 'AI-assisted development', 'LLM workflows'] },
  { label: 'Tools', items: ['SQL', 'Git', 'GitHub'] },
  { label: 'Focus', items: ['Responsive UI', 'Component-based development'] },
] as const

export const experience = {
  company: 'WEBILEAPPS (INDIA) PRIVATE LIMITED',
  role: 'Associate Software Engineer',
  focus: 'Front-End Development & Application Enhancement',
  summary:
    'Built responsive interfaces, used AI-assisted development to deliver application enhancements, and helped resolve production and user-reported issues.',
  tags: ['React.js', 'TypeScript', 'Material UI', 'AI-assisted development', 'Production Support'],
}

export const education = {
  years: '2019 – 2023',
  degree: 'B.Tech in Electronics & Communication Engineering',
  school: 'Jawaharlal Nehru Technological University',
}

export const achievements = [
  {
    index: '01',
    before: 'Received the ',
    emphasis: 'Values Award – Evolve on Demand',
    after: ' from KFintech for dedication, adaptability, integrity, and exceptional contribution.',
  },
  {
    index: '02',
    text: 'Improved application stability by proactively identifying, debugging, and resolving issues.',
  },
  {
    index: '03',
    text: 'Resolved production and application issues within required timelines.',
  },
  {
    index: '04',
    text: 'Worked with cross-functional teams to deliver business-critical enhancements.',
  },
  {
    index: '05',
    text: 'Supported application releases through issue resolution, testing coordination, and post-deployment support.',
  },
] as const

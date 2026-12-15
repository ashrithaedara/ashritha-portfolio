export const profile = {
  name: 'Ashritha Edara',
  initials: 'AE',
  role: 'React Developer',
  headline: 'Software Engineer · React.js Developer · UI Development · TypeScript',
  summary:
    'I’m a front-end developer with 1+ years of experience building responsive React interfaces, delivering application enhancements, and supporting production applications.',
  specialtyLabel: 'React.js & TypeScript',
  specialties: [
    'Responsive UI development',
    'Reusable components',
    'Production application support',
  ],
  stats: [
    { value: '1+ years', label: 'Experience' },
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
    cover: 'Front-end development · Application support',
    title: 'IRIS Distributor Portal',
    summary:
      'A distributor management portal for onboarding, profile management, and day-to-day operations.',
    tags: ['React.js', 'TypeScript', 'JavaScript', 'Material UI', 'HTML5', 'CSS3'],
    featured: true,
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
  { label: 'Tools', items: ['SQL', 'Git', 'GitHub'] },
  { label: 'Focus', items: ['Responsive UI', 'Component-based development'] },
] as const

export const experience = {
  company: 'WEBILEAPPS (INDIA) PRIVATE LIMITED',
  role: 'Associate Software Engineer',
  focus: 'Front-End Development & Application Enhancement',
  summary:
    'Built responsive interfaces, delivered application enhancements, and helped resolve production and user-reported issues.',
  tags: ['React.js', 'TypeScript', 'Material UI', 'Production Support'],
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

import {
  BarChart3,
  Braces,
  Code2,
  Database,
  GitBranch,
  Globe,
  Layers3,
  Mail,
  Network,
  Rocket,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react'

export const profile = {
  name: 'Venkatesh',
  role: 'Full-stack Developer',
  location: 'India',
  email: 'hello@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/your-profile',
  resume: '/resume.pdf',
  headline: 'Software developer focused on clean, reliable web applications.',
  intro:
    'I build practical React interfaces, backend systems, and product workflows that are simple to use and easy to maintain. I am looking for software development roles where I can contribute to real product work.',
}

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const socials = [
  { label: 'GitHub', href: profile.github, icon: GitBranch },
  { label: 'LinkedIn', href: profile.linkedin, icon: Network },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export const stats = [
  { label: 'Core stack', value: 'React' },
  { label: 'Focus', value: 'SaaS UI' },
  { label: 'Status', value: 'Open' },
]

export const timeline = [
  {
    period: 'Now',
    title: 'Building production-grade portfolio systems',
    text: 'Focusing on polished frontends, clean component architecture, and thoughtful developer experience.',
  },
  {
    period: 'Recently',
    title: 'Explored dashboard and analytics products',
    text: 'Designed interfaces that combine data clarity, responsive layouts, and smooth micro-interactions.',
  },
  {
    period: 'Foundation',
    title: 'Full-stack engineering fundamentals',
    text: 'Worked across React, APIs, databases, deployment workflows, and collaborative tooling.',
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Responsive UI'],
  },
  {
    title: 'Backend',
    icon: Server,
    items: ['Node.js', 'Express', 'REST APIs', 'Auth', 'Service Design'],
  },
  {
    title: 'Database',
    icon: Database,
    items: ['MongoDB', 'PostgreSQL', 'SQL', 'Data Modeling', 'Caching'],
  },
  {
    title: 'Tools',
    icon: Terminal,
    items: ['Git', 'GitHub', 'Figma', 'Vercel', 'Postman'],
  },
]

export const projects = [
  {
    title: 'PaceUp',
    description:
      'A premium productivity and fitness progress platform with goal tracking, analytics, and personalized routines.',
    stack: ['React', 'Node.js', 'MongoDB', 'Tailwind', 'Charts'],
    github: 'https://github.com/your-username/paceup',
    demo: 'https://paceup.example.com',
    featured: true,
    highlights: ['Habit velocity insights', 'Weekly performance snapshots', 'Goal cohorts and reminders'],
    metrics: [
      { label: 'Weekly consistency', value: '84%' },
      { label: 'Active routines', value: '18' },
      { label: 'Goal lift', value: '+32%' },
    ],
  },
  {
    title: 'Atlas CRM',
    description: 'A compact sales workspace for managing accounts, tasks, and pipeline health.',
    stack: ['React', 'Express', 'PostgreSQL'],
    github: 'https://github.com/your-username/atlas-crm',
    demo: 'https://atlas.example.com',
  },
  {
    title: 'Flowdesk',
    description: 'A Notion-inspired planning dashboard with boards, timelines, and collaborative notes.',
    stack: ['Vite', 'Tailwind', 'Firebase'],
    github: 'https://github.com/your-username/flowdesk',
    demo: 'https://flowdesk.example.com',
  },
  {
    title: 'API Forge',
    description: 'Developer tooling for testing endpoints, saving collections, and sharing API docs.',
    stack: ['Node.js', 'React', 'JWT'],
    github: 'https://github.com/your-username/api-forge',
    demo: 'https://apiforge.example.com',
  },
]

export const featureIcons = [Rocket, Workflow, BarChart3, Braces, Layers3, Network, Globe, Sparkles]

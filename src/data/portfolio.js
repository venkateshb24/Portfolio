import {
  BarChart3,
  Braces,
  BriefcaseBusiness,
  GitBranch,
  Globe,
  Layers3,
  Mail,
  Network,
  Rocket,
  Sparkles,
  Workflow,
} from 'lucide-react'

export const profile = {
  name: 'Venkatesh B',
  role: 'Full Stack Developer crafting clean and modern web applications',
  location: 'India',
  phone: '+91 - 8667797045',
  email: 'venkateshb0018@gmail.com',
  github: 'https://github.com/venkateshb24',
  linkedin: 'https://www.linkedin.com/in/venkatesh-b-945b91329/',
  resume: '/resume.pdf',
  headline: 'Crafting modern web applications with precision, performance, and clean user experiences.',
}

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const socials = [
  { label: 'GitHub', href: profile.github, icon: GitBranch },
  { label: 'LinkedIn', href: profile.linkedin, icon: Network },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export const stats = [
  { label: 'Core stack', value: 'MERN' },
  { label: 'Focus', value: 'SDE + DSA' },
  { label: 'Status', value: 'Open to opportunities' },
]

export const timeline = [
  {
    period: 'Now',
    title: 'Full-stack product building',
    text: 'Designing and shipping web apps with React, Node, and thoughtful UI — from auth flows to dashboards.',
  },
  {
    period: 'Recently',
    title: 'Event management platform',
    text: 'Built a MERN application with JWT auth, REST APIs, role-based access, and an admin dashboard.',
  },
  {
    period: 'Earlier',
    title: 'Learning by building',
    text: 'Explored e-commerce UIs, real-time systems, and projects that blend frontend polish with solid backends.',
  },
]

export const skillGroups = [
  {
    title: 'Languages',
    items: ['C', 'C++', 'Java'],
  },
  {
    title: 'Core concepts',
    items: ['Data Structures', 'OOP', 'DBMS'],
  },
  {
    title: 'Web',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    items: ['MySQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Canva'],
  },
]

export const projects = [
  {
    title: 'Student Productivity & DSA Consistency Tracker',
    description:
      'MERN app to track DSA practice, coding streaks, and academic goals with secure JWT authentication and dashboard-style insights.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'React Hooks'],
    image: '/projects/dsa-tracker.png',
    github: 'https://github.com/venkateshb24/STUDENT-PRODUCTIVITY-TRACKER.git',
    demo: 'https://example.com',
  },
  {
    title: 'E-Commerce Web Application',
    description:
      'Responsive e-commerce UI with search/filtering, cart management, and localStorage-based authentication; built reusable UI components with Tailwind.',
    stack: ['React', 'JavaScript', 'Context API', 'Tailwind CSS', 'LocalStorage'],
    image: '/projects/ecommerce.png',
    github: 'https://github.com/venkateshb24/FUTURE_FS_02_ECommerce.git',
    demo: 'https://example.com',
  },
  {
    title: 'AI-Powered Accident Detection System',
    description:
      'Real-time accident detection using YOLO + OpenCV from live video feeds, with automated alerts using GPS + Twilio APIs.',
    stack: ['Python', 'OpenCV', 'YOLO', 'Twilio', 'Google Maps API'],
    image: '/projects/accident-detection.png',
    github: 'https://github.com/venkateshb24/accident-detection-yolo',
    demo: 'https://example.com',
  },
]

export const experiences = [
  {
    role: 'MERN Stack Intern',
    company: 'Better Tomorrow',
    duration: '2025',
    description:
      'Worked on full stack web applications using the MERN stack, focusing on backend APIs, authentication systems, and responsive frontend interfaces. Built a capstone project with secure JWT authentication and role-based functionality.',
    skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    certificate: '/certificates/mern-intern.png',
  },
  {
    role: 'Full Stack Web Development Intern',
    company: 'Future Interns',
    duration: '2025',
    description:
      'Completed a one-month internship focused on independent full stack development tasks and modern web application workflows. Strengthened frontend development, backend integration, and project structuring skills.',
    skills: ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js'],
    certificate: '/certificates/fullstack-intern.png',
  },
]

export const featureIcons = [BriefcaseBusiness, Rocket, Workflow, BarChart3, Braces, Layers3, Network, Globe, Sparkles]

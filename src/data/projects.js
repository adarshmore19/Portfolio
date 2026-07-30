import expenzerImage from '../assets/project-images/expenzer.jpg'
import heartMonitoringImage from '../assets/project-images/heart-monitoring.jpg'
import mapGeneratorImage from '../assets/project-images/map-generator.jpg'
import odysseusPortalImage from '../assets/project-images/odysseus-portal.svg'

export const projects = [
  {
    title: 'Expenzer',
    tagline: 'AI Expense Tracker',
    description: 'An intelligent finance assistant that classifies spending and surfaces trends with a beautiful dashboard.',
    tech: ['Python', 'Flask', 'MySQL', 'AI'],
    image: expenzerImage,
    links: { github: 'https://github.com/adarshmore19/Expenzer' },
  },
  {
    title: 'Heart Monitoring',
    tagline: 'Remote Heart Monitoring using rPPG',
    description: 'A computer vision system that estimates pulse from facial video using MediaPipe and OpenCV.',
    tech: ['YOLO', 'MediaPipe', 'OpenCV', 'Python'],
    image: heartMonitoringImage,
    links: { github: 'https://github.com/adarshmore19/Contactless-Cardiac-Monitoring-using-rPPG' },
  },
  {
    title: 'Map Generator',
    tagline: 'Interactive mapping experience',
    description: 'An animated map builder that draws routes, pins locations, and visualizes journeys.',
    tech: ['React', 'Framer Motion', 'JavaScript', 'Vite'],
    image: mapGeneratorImage,
    links: { github: 'https://github.com/bunnerman/MapGen-Project' },
  },
  {
    title: 'Odysseus Portal',
    tagline: 'Modern Full-Stack Portal',
    description: 'A seamless, full-stack application featuring robust data handling, beautiful responsive UI, and secure integrations.',
    tech: ['React', 'TypeScript', 'Supabase', 'REST API'],
    image: odysseusPortalImage,
    links: { github: 'https://github.com/adarshmore19/odysseus' },
  },
]

export const skills = [
  {
    title: 'Languages',
    items: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Tailwind', 'Vite', 'Framer Motion'],
  },
  {
    title: 'Backend',
    items: ['Flask', 'FastAPI', 'Express', 'REST API'],
  },
  {
    title: 'AI',
    items: ['OpenAI', 'OCR', 'YOLO', 'MediaPipe', 'NLP'],
  },
  {
    title: 'DevOps',
    items: ['Git', 'GitHub', 'GitLab', 'Docker', 'CI/CD', 'Linux'],
  },
  {
    title: 'Database',
    items: ['MySQL', 'PostgreSQL', 'Supabase'],
  },
]

export const experience = [
  {
    title: 'Cloud Associate Intern',
    time: '2026',
    details: 'Built cloud-native workflows and supported automation initiatives.',
  },
  {
    title: 'AI Project Builder',
    time: '2024',
    details: 'Created practical AI products spanning analytics, computer vision, and automation.',
  },
  {
    title: 'Hackathons & Open Source',
    time: '2024 - Ongoing',
    details: 'Secured 9th position in a competitive hackathon. Shipped prototypes, learned in public, and contributed to collaborative engineering work.',
  },
  {
    title: 'Learning Automation',
    time: '2025',
    details: 'Focused on making systems faster, reliable, and easier to operate at scale.',
  },
]

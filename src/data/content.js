export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#process', label: 'Process' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export const typingPhrases = [
  'Front-End Developer',
  'React Developer',
  'AI Enthusiast',
]

export const heroStats = [
  { count: 6, label: 'Projects Shipped' },
  { count: 6, label: 'Core Technologies' },
  { count: 1, label: 'Software House, In Progress' },
]

export const aboutFacts = [
  { label: 'Based in', value: 'Pakistan' },
  { label: 'Currently', value: 'Frontend Dev @ RK TechTribe' },
  { label: 'Focus', value: 'React & Tailwind' },
  { label: 'Exploring', value: 'AI Integrations' },
]

export const skillGroups = [
  { rank: '01', title: 'Markup & Styling', tags: ['HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { rank: '02', title: 'JavaScript & React', tags: ['JavaScript', 'React'] },
  { rank: '03', title: 'Backend', tags: ['PHP', 'SQL', 'MySQL'] },
  { rank: '04', title: 'AI & Tooling', tags: ['AI Integrations', 'Prompt Engineering', 'Git & GitHub', 'VS Code'] },
]

export const processSteps = [
  { num: '01', title: 'Requirements', body: 'Understand the goal, users, and constraints before anything else.' },
  { num: '02', title: 'Plan', body: 'Map structure, scope, and timeline so there are no surprises later.' },
  { num: '03', title: 'Develop', body: 'Build in focused increments, keeping code clean and reviewable.' },
  { num: '04', title: 'Review', body: 'Test across devices, gather feedback, and refine before shipping.' },
  { num: '05', title: 'Deliver', body: 'Deploy, hand off, and stay available for what comes after launch.' },
]

export const projects = [
  {
    id: 'medicare',
    image: '/assets/images/medicare.png',
    alt: 'Medicare HMS admin dashboard showing doctors, patients, appointments, and system summary',
    category: 'Full-Stack Web Application',
    status: 'Final Year Project',
    statusVariant: 'private',
    title: 'Medicare HMS',
    description: 'A complete Hospital Management System that digitizes patient management, appointments, billing, and hospital administration.',
    links: [],
    privateLabel: 'Private Project',
  },
  {
    id: 'password-generator',
    image: '/assets/images/paswwordgenerator.png',
    alt: 'Password Generator app showing a generated password with length and character options',
    category: 'JavaScript Utility',
    status: 'Live',
    title: 'Password Generator',
    description: 'A secure password generator with customizable options for creating strong and reliable passwords.',
    links: [
      { label: 'Live Demo', href: 'https://paswwordgenerator-mudassarsaeed.netlify.app/', variant: 'primary' },
      { label: 'GitHub', href: 'https://github.com/mudassar-saeed/paswwordgenerator-mudassarsaeed', variant: 'ghost' },
    ],
  },
  {
    id: 'weather-app',
    image: '/assets/images/weather-app.png',
    alt: 'Weather App showing current conditions for Karachi, Pakistan with temperature, humidity, wind, and pressure',
    category: 'API Integration',
    status: 'Live',
    title: 'Weather App',
    description: 'A real-time weather application that displays accurate weather information for cities worldwide.',
    links: [
      { label: 'Live Demo', href: 'https://weather-app-mudassar-saaeed.netlify.app/', variant: 'primary' },
      { label: 'GitHub', href: 'https://github.com/mudassar-saeed/weather-app-mudassar-saaeed', variant: 'ghost' },
    ],
  },
  {
    id: 'quiz-app',
    image: '/assets/images/quiz-app.png',
    alt: 'Quiz Time app showing a multiple-choice question with score tracker',
    category: 'Interactive Learning App',
    status: 'Live',
    title: 'Quiz App',
    description: 'An interactive quiz platform with dynamic questions, instant scoring, and responsive design.',
    links: [
      { label: 'Live Demo', href: 'https://quizapp-mudassarsaeed.netlify.app/', variant: 'primary' },
      { label: 'GitHub', href: 'https://github.com/mudassar-saeed/quizapp-mudassarsaeed', variant: 'ghost' },
    ],
  },
  {
    id: 'zenvo',
    image: '/assets/images/zenvo.png',
    alt: 'Zenvo Solutions solar installation company homepage',
    category: 'Business Website',
    status: 'Live',
    title: 'Zenvo Solutions',
    description: 'A modern corporate website designed to present business services with a clean and professional user experience.',
    links: [
      { label: 'Live Demo', href: 'https://zenvo-solutions.netlify.app/', variant: 'primary' },
    ],
  },
  {
    id: 'peakified',
    image: '/assets/images/peakified.png',
    alt: 'Peakified digital growth agency homepage with revenue and performance metrics',
    category: 'Corporate Website',
    status: 'Live',
    title: 'Peakified',
    description: 'A responsive business website designed to showcase company services with a modern and professional interface.',
    links: [
      { label: 'Live Demo', href: 'https://www.peakified.com/', variant: 'primary' },
    ],
  },
]

export const experience = [
  {
    date: 'Current',
    role: 'Frontend Developer',
    tag: 'RK TechTribe',
    tagVariant: 'accent',
    body: 'Building front-end interfaces as part of the team, working primarily with React and modern CSS tooling.',
  },
  {
    date: 'Ongoing',
    role: 'Freelance Development',
    tag: 'Independent',
    body: 'Delivering business websites and web apps for clients, including Zenvo Solutions and Peakified.',
  },
  {
    date: 'Ongoing',
    role: 'Personal Projects',
    tag: 'Self-directed',
    body: 'Building and shipping utilities and applications, from a password generator to a quiz platform, to sharpen React and JavaScript fundamentals.',
  },
]

export const contactLinks = [
  { label: 'saeed.mudassar13@gmail.com', href: 'mailto:saeed.mudassar13@gmail.com', icon: 'mail' },
  { label: '+92 348 2020186', href: 'tel:+923482020186', icon: 'phone' },
  { label: 'WhatsApp', href: 'https://wa.me/923482020186', icon: 'whatsapp', external: true },
  { label: 'GitHub', href: 'https://github.com/mudassar-saeed', icon: 'github', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-mudassar-saeed/', icon: 'linkedin', external: true },
]

export const footerSocials = [
  { href: 'https://github.com/mudassar-saeed', icon: 'github', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/muhammad-mudassar-saeed/', icon: 'linkedin', label: 'LinkedIn' },
  { href: 'https://web.facebook.com/mudassarsaeed13/', icon: 'facebook', label: 'Facebook' },
]

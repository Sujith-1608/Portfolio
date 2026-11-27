export const siteConfig = {
  name: 'Sujith Reddy Sama',
  shortName: 'Sujith Reddy',
  initials: 'SRS',
  role: 'Software Engineer | Python Automation | DevOps',
  tagline: 'Python Automation · DevOps & CI/CD · Cloud-Native',
  email: import.meta.env.VITE_EMAIL || 'sujithrsama@gmail.com',
  github: import.meta.env.VITE_GITHUB_URL || 'https://github.com/Sujith-1608',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/sujithreddy-sama',
  resumePath: '/resume.pdf',
  techStack: 'Python • SQL • Jenkins • Harness • Kubernetes • Helm',
  availability: 'HYDERABAD, INDIA · OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES',
  githubUsername: import.meta.env.VITE_GITHUB_USERNAME || 'Sujith-1608',
} as const;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#journey' },
  { label: 'Contact', href: '#contact' },
] as const;

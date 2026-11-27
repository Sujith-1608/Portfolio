import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'Python', description: 'Automation scripting, development, and problem solving' },
      { name: 'Java', description: 'Object-oriented programming and application development' },
      { name: 'SQL', description: 'Relational data querying and database fundamentals' },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI Coding Tools',
    skills: [
      { name: 'Codex', description: 'AI-assisted software development' },
      { name: 'GitHub Copilot', description: 'Code suggestions and development assistance' },
      { name: 'Cursor', description: 'AI-powered code editing and development' },
      { name: 'Claude', description: 'AI assistance for coding and technical problem solving' },
    ],
  },
  {
    id: 'ai-development',
    title: 'AI-Assisted Development',
    skills: [
      { name: 'Code Generation', description: 'Generating implementation drafts with AI assistance' },
      { name: 'Debugging', description: 'Investigating and resolving implementation issues' },
      { name: 'Code Refactoring', description: 'Improving code structure and maintainability' },
      { name: 'Code Review', description: 'Reviewing and refining code changes' },
      { name: 'Prompt Engineering', description: 'Writing effective prompts for development tasks' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & CI/CD',
    skills: [
      { name: 'Jenkins', description: 'Pipeline automation and CI/CD workflows' },
      { name: 'Harness', description: 'Application deployment and release workflows' },
      { name: 'Docker', description: 'Container image and Dockerfile workflows' },
      { name: 'Kubernetes', description: 'Container orchestration and deployment validation' },
      { name: 'Helm', description: 'Kubernetes application deployment management' },
    ],
  },
  {
    id: 'version-control',
    title: 'Version Control',
    skills: [
      { name: 'Git', description: 'Version control and collaborative development' },
      { name: 'GitHub', description: 'Repository and pull-request workflows' },
      { name: 'Branching', description: 'Branch creation and management' },
      { name: 'Pull Requests', description: 'PR creation, CI checks, and merge workflows' },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Observability',
    skills: [
      { name: 'Grafana', description: 'Dashboard-based application and deployment monitoring' },
      { name: 'Kibana', description: 'Log exploration and troubleshooting' },
    ],
  },
  {
    id: 'operating-systems',
    title: 'Operating Systems & Troubleshooting',
    skills: [
      { name: 'Linux', description: 'Command-line operations, system navigation, and troubleshooting' },
    ],
  },
  {
    id: 'core',
    title: 'Core Concepts',
    skills: [
      { name: 'OOP', description: 'Object-oriented programming principles' },
      { name: 'Data Structures', description: 'Core data organization and problem-solving concepts' },
      { name: 'SDLC', description: 'Software development life cycle' },
      { name: 'Agile Methodology', description: 'Iterative development and collaboration' },
      { name: 'Software Testing', description: 'Validation and quality checks' },
      { name: 'Automation', description: 'Automating repetitive engineering workflows' },
      { name: 'Cloud-Native Fundamentals', description: 'Containerized applications and cloud deployment concepts' },
    ],
  },
];

import type { Certification, EducationItem, JourneyItem } from '../types';

export const journeyItems: JourneyItem[] = [
  {
    year: 'April 2023 – June 2023',
    title: 'Web Development Intern · PHN Technology',
    description:
      'Completed an online web development internship, gaining practical exposure to web technologies and application development.',
  },
  {
    year: 'August 2023 – October 2023',
    title: 'Salesforce Administrator Virtual Internship',
    description:
      'Completed a Salesforce administration virtual internship and gained foundational exposure to CRM administration concepts and platform workflows.',
  },
  {
    year: 'August 2024 – August 2025',
    title: 'Independent Learning & Project Development',
    description:
      'Focused on strengthening software engineering fundamentals, developing personal projects, and building practical skills in Python, SQL, automation, web development, and DevOps while preparing for professional opportunities.',
  },
  {
    year: 'August 2025 – August 2026',
    title: 'Software Engineer Trainee · Cisco',
    description:
      'Developed Python automation for ECR and Dockerfile workflows; automated Git branching, commits, pull requests, CI checks, and merges; integrated Jenkins pipelines; supported multi-environment deployments using Harness, Kubernetes, and Helm; and validated deployments using test clients, Grafana, and Kibana.',
  },
  {
    year: 'Present',
    title: 'Continuous Engineering Growth',
    description:
      'Continuing to build practical software engineering skills through hands-on projects, Python and Java programming, SQL, DevOps practices, and AI-assisted development workflows.',
  },
];

export const educationItems: EducationItem[] = [
  {
    degree: 'B.Tech – Computer Science & Engineering',
    institution: 'Sri Indu College of Engineering and Technology · Rangareddy, Telangana',
    period: '2020–2024',
    score: 'GPA: 7.34 / 10',
    highlight: true,
  },
  {
    degree: 'Intermediate – MPC',
    institution: 'Narayana Junior College',
    period: '',
    score: '90.6%',
    highlight: false,
  },
  {
    degree: 'SSC',
    institution: 'Narayana Concept School',
    period: '',
    score: '8.5 GPA',
    highlight: false,
  },
];


export const certifications: Certification[] = [
  {
    id: 'cisco-ai',
    title: 'Cisco Certified AI Technical Practitioner',
    organization: 'Cisco',
    year: 'July 2026',
    url: 'https://drive.google.com/file/d/1DPchSvECQs39bm8Zabfx_lOL9l319lXv/view?usp=drive_link',
  },
  {
    id: 'cisco-apprenticeship',
    title: 'Cisco Software Engineering Apprenticeship',
    organization: 'Cisco',
    year: 'August 2026',
    url: 'https://drive.google.com/file/d/1yBnez0OVdHhlKqCOpHePEZN4OtswMHEv/view?usp=drive_link',
  },
  {
    id: 'career-essentials',
    title: 'Career Essentials',
    organization: 'Microsoft & LinkedIn',
    year: 'October 2024',
    url: 'https://drive.google.com/file/d/1cy9rqtWoYUCinXF0C0syM07jxjJMPoE2/view?usp=sharing',
  },
  {
    id: 'salesforce',
    title: 'Salesforce Admin Virtual Internship',
    organization: 'Salesforce',
    year: 'October 2023',
    url: 'https://drive.google.com/file/d/1V_ybuyDsvIFKhh-2wfhFhG_JXFluwGYB/view?usp=sharing',
  },
  {
    id: 'web-dev',
    title: 'Web Development Internship',
    organization: 'PHN Technology Pvt. Ltd.',
    year: 'August 2023',
    url: 'https://drive.google.com/file/d/1XRutq64A-L0xalFwyQrwEyWGu9esP8yW/view?usp=sharing',
  },
  {
    id: 'ml-python',
    title: 'Machine Learning with Python',
    organization: 'Verzeo',
    year: 'December 2022',
    url: 'https://drive.google.com/file/d/1tLp5xE798RmUk5isioWvwzyZAK13W9jX/view?usp=sharing',
  },
];


export const aboutStats = [
  { value: '1 Year', label: 'Cisco Experience' },
  { value: '2024', label: 'B.Tech Graduate' },
  { value: '6', label: 'Featured Projects' },
  { value: 'Python', label: 'Automation Focus' },
] as const;

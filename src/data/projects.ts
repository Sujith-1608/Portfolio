import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'peopledesk',
    title: 'PeopleDesk – Employee & Payroll Management System',
    shortDescription:
      'A full-stack HR and payroll management application for organizing employee information and supporting core workforce administration workflows.',
    problem:
      'Employee and payroll information needs a centralized system that is easier to maintain, search, and manage than disconnected records.',
    approach:
      'Built a full-stack application with a React interface, Node.js and Express backend, and a PostgreSQL database. Implemented structured data models and connected the frontend to backend APIs.',
    features: [
      'Employee record management',
      'Department and job role organization',
      'Payroll data management',
      'Authenticated application access',
    ],
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'REST API'],
    accent: '#6366f1',
    variant: 'dashboard',
    githubUrl: '',
    liveUrl: '',
    image: '/images/projects/peopledesk.png',
  },
  {
    id: 'hotel-booking',
    title: 'Hotel Booking Application',
    shortDescription:
      'A responsive hotel booking web application that provides a user-facing experience for exploring hotels and progressing through booking interactions.',
    problem:
      'Travelers need a clear and convenient interface to discover accommodation options and navigate booking-related information.',
    approach:
      'Developed a React-based frontend using reusable UI components and a responsive layout, then deployed the application through Vercel.',
    features: [
      'Hotel discovery and browsing interface',
      'Responsive page layouts',
      'Reusable React components',
      'Deployed web application',
    ],
    tech: ['React', 'JavaScript', 'HTML', 'CSS', 'Vercel'],
    accent: '#f472b6',
    variant: 'booking',
    githubUrl: 'https://github.com/Sujith-1608/Hotel-Booking',
    liveUrl: 'https://hotel-booking-snowy-nine.vercel.app',
    image: '/images/projects/hotel-booking.png',
  },
  {
    id: 'lung-cancer-identification',
    title: 'Artificial Neural Network Approaches for Lung Cancer Identification',
    shortDescription:
      'An academic machine-learning project focused on identifying potential lung abnormalities from CT scan images.',
    problem:
      'Analyzing medical scan images can be time-consuming, motivating exploration of computational techniques that may assist early identification of abnormalities.',
    approach:
      'Explored image-processing and machine-learning approaches, including neural-network methods, to build and test a CT-image-based identification workflow.',
    features: [
      'CT scan image analysis',
      'Machine-learning model exploration',
      'Image-processing workflow',
      'Model development and testing',
    ],
    tech: ['Python', 'CNN', 'SVM', 'K-NN', 'K-Means'],
    accent: '#22d3ee',
    variant: 'interactive',
    githubUrl: '',
    liveUrl: '',
    image: '/images/projects/lung-cancer.png',
  },
  {
    id: 'confidential-image-sharing',
    title: 'Boosting Confidentiality in Digital Image Sharing',
    shortDescription:
      'A privacy-focused academic project that uses a trust-based approach to control access to images shared on social platforms.',
    problem:
      'Digital image sharing can expose sensitive content when access is not appropriately restricted.',
    approach:
      'Developed a web application using J2EE technologies and MySQL, implementing a trust-based mechanism to restrict access to sensitive images.',
    features: [
      'Trust-based access control',
      'Privacy-aware image sharing',
      'Backend application integration',
      'Relational data storage',
    ],
    tech: ['J2EE', 'JSP', 'Servlets', 'JavaBeans', 'MySQL', 'Tomcat'],
    accent: '#a78bfa',
    variant: 'brand',
    githubUrl: '',
    liveUrl: '',
    image: '/images/projects/image-sharing.png',
  },
  {
    id: 'nike-brand-page',
    title: 'Nike Brand Page',
    shortDescription:
      'A responsive Nike-inspired brand landing page focused on clean visual hierarchy, reusable components, and modern frontend presentation.',
    problem:
      'A brand landing page should communicate product identity clearly while remaining usable across different screen sizes.',
    approach:
      'Built a responsive React landing page with structured components, HTML, CSS, and JavaScript, and deployed it using Vercel.',
    features: [
      'Responsive landing page design',
      'Reusable component structure',
      'Clean product-focused layout',
      'Lightweight frontend implementation',
    ],
    tech: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Vercel'],
    accent: '#e5e7eb',
    variant: 'brand',
    githubUrl: 'https://github.com/Sujith-1608/Brand-Page',
    liveUrl: 'https://brand-page-git-main-sujiths-projects-dd9dbe17.vercel.app',
    image: '/images/projects/nike-brand-page.png',
  },
  {
    id: 'screen-time-analysis',
    title: 'Screen Time Analysis & Visualization',
    shortDescription:
      'A Python data-analysis project that explores screen-time usage, app activity, notifications, and usage patterns through visualizations.',
    problem:
      'Raw screen-time data can be difficult to interpret without clear summaries of usage trends and relationships between activity metrics.',
    approach:
      'Analyzed a screen-time dataset using Python and created time-series, distribution, trend, and correlation visualizations.',
    features: [
      'Time-series analysis of screen time',
      'Correlation analysis between metrics',
      'Distribution and trend plots',
      'Notebook and Python script implementations',
    ],
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'],
    accent: '#34d399',
    variant: 'api',
    githubUrl: 'https://github.com/Sujith-1608/screentime_analysis',
    liveUrl: '',
    image: '/images/projects/screentime-analysis.png',
  },
];

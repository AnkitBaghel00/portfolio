export interface Project {
  slug: string; title: string; summary: string;
  tags: string[]; status: 'Completed' | 'In Progress'; github: string;
}

const gh = 'https://github.com/AnkitBaghel00';

export const PROJECTS: Project[] = [
  { slug: 'task-manager', title: 'Task Management API', status: 'Completed',
    summary: 'REST API with JWT auth and role-based access.',
    tags: ['Spring Boot', 'MySQL', 'Docker'], github: gh },   // add repo name
  { slug: 'kubersim', title: 'KuberSim', status: 'In Progress',
    summary: 'Paper-trading platform with virtual money, built as microservices.',
    tags: ['Spring Boot', 'Kafka', 'Docker'], github: `${gh}/kubersim` },
  { slug: 'email-writer', title: 'Email Writer', status: 'In Progress',
    summary: 'AI email generator using the Gemini API.',
    tags: ['Spring Boot', 'WebClient'], github: gh },          // add repo name
];
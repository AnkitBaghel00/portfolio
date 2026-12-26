export interface ProjectDetail {
  features: { title: string; text: string }[];
  architecture: string[];
  endpoints: { method: string; path: string; access: string; text: string }[];
  challenges: { title: string; text: string }[];
}

export const DETAILS: Record<string, ProjectDetail> = {
  'task-manager': {
    features: [
      { title: 'JWT Authentication', text: 'Stateless login with BCrypt password hashing.' },
      { title: 'Role-Based Access', text: 'Separate ADMIN, MANAGER and MEMBER roles.' },
      { title: 'Pagination', text: 'Paged list responses using Spring Data.' },
      { title: 'Docker Setup', text: 'Multi-stage Dockerfile and Docker Compose with MySQL.' },
    ],
    architecture: ['REST Client', 'JWT Security Filter', 'Controller & Service', 'JPA / MySQL'],
    endpoints: [],   // copy from your controllers
    challenges: [
      { title: 'Container startup order', text: 'Used a MySQL healthcheck so the app starts after the database is ready.' },
    ],
  },
};
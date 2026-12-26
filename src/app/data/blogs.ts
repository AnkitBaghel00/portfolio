export interface Blog {
  slug: string; title: string; tag: string;
  date?: string; readTime?: string;   // add when published
}

export const BLOGS: Blog[] = [
  { slug: 'hashmap-internals', title: 'How HashMap Works Internally', tag: 'Java Internals' },
  { slug: 'jwt-spring-boot', title: 'JWT Authentication in Spring Boot', tag: 'Spring Security' },
  { slug: 'dockerize-spring-boot', title: 'Dockerizing a Spring Boot App with MySQL', tag: 'Docker' },
];
export interface Blog {
  slug: string; title: string; tag: string;
  date?: string; readTime?: string;   // add when published
  summary: string;
}

export const BLOGS: Blog[] = [
  { slug: 'hashmap-internals', title: 'How HashMap Works Internally', tag: 'Java Internals', summary: 'Buckets, hashing, treeification and load factor.' },
  { slug: 'jwt-spring-boot', title: 'JWT Authentication in Spring Boot', tag: 'Spring Security', summary: 'Learn how to implement JWT authentication in a Spring Boot application.' },
  { slug: 'dockerize-spring-boot', title: 'Dockerizing a Spring Boot App with MySQL', tag: 'Docker', summary: 'Learn how to containerize a Spring Boot application with MySQL.' },
];
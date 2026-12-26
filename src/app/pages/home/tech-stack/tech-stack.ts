import { Component } from '@angular/core';

interface TechGroup {
  title: string;
  items: string[];
}

@Component({
  imports: [],
  selector: 'app-tech-stack',
  styleUrl: './tech-stack.css',
  templateUrl: './tech-stack.html',
})
export class TechStack {

 groups = [
  { name: 'Backend', items: ['Java', 'Spring Boot', 'Hibernate/JPA', 'REST'] },
  { name: 'Database', items: ['MySQL', 'MongoDB'] },
  { name: 'Tools', items: ['Git', 'Maven', 'Docker', 'Postman'] },
  { name: 'Testing', items: ['JUnit 5', 'Mockito'] },
];
}

import { Component, computed, signal } from '@angular/core';
import { Category, PROJECTS } from '../../data/projects';
import { ProjectCard } from '../../shared/project-card/project-card';

type Filter = 'All' | Category;


@Component({
  imports: [ProjectCard],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  projects = PROJECTS;

  filters: Filter[] = ['All', 'Backend', 'Microservices', 'AI'];
  selected = signal<Filter>('All');

  filtered = computed(() =>
    this.selected() === 'All'
      ? PROJECTS
      : PROJECTS.filter(p => p.category === this.selected()));
}
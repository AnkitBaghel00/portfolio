import { Component } from '@angular/core';
import { PROJECTS } from '../../data/projects';
import { ProjectCard } from '../../shared/project-card/project-card';

@Component({
  imports: [ProjectCard],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  projects = PROJECTS;
}
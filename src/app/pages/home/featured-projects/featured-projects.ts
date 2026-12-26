import { Component } from '@angular/core';
import { ProjectCard } from '../../../shared/project-card/project-card';
import { PROJECTS } from '../../../data/projects';


@Component({
  imports: [ProjectCard],
  selector: 'app-featured-projects',
  styleUrl: './featured-projects.css',
  templateUrl: './featured-projects.html',
})
export class FeaturedProjects {

  projects = PROJECTS;


}

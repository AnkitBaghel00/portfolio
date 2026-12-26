import { Component, input } from '@angular/core';
import { Project } from '../../data/projects';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-project-card',
  styleUrl: './project-card.css',
  templateUrl: './project-card.html',
})
export class ProjectCard {
    project = input.required<Project>();

}

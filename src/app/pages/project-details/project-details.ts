import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DETAILS } from '../../data/project-details';
import { PROJECTS } from '../../data/projects';

@Component({
  imports: [RouterLink],
  selector: 'app-project-details',
  styleUrl: './project-details.css',
  templateUrl: './project-details.html',
})
export class ProjectDetails {
  slug = input.required<string>();
  project = computed(() => PROJECTS.find(p => p.slug === this.slug()));
  detail = computed(() => DETAILS[this.slug()]);
}

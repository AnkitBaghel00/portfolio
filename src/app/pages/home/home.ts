import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { TechStack } from './tech-stack/tech-stack';
import { FeaturedProjects } from './featured-projects/featured-projects';

@Component({
  imports: [Hero, TechStack, FeaturedProjects],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}

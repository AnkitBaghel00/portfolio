import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { TechStack } from './tech-stack/tech-stack';
import { FeaturedProjects } from './featured-projects/featured-projects';
import { LatestBlogs } from './latest-blogs/latest-blogs';
import { ContactBanner } from './contact-banner/contact-banner';

@Component({
  imports: [Hero, TechStack, FeaturedProjects,LatestBlogs, ContactBanner],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}

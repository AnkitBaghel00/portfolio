import { Component } from '@angular/core';
import { SITE } from '../../data/site';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
    site = SITE;
  // add one line of work you actually did to each "text"
  experience = [
    { period: 'Feb 2026 – Jun 2026', role: 'Junior Software Developer', company: 'MobiCloud Technologies', text: '' },
    { period: 'Jul 2025 – Jan 2026', role: 'Software Development Intern', company: 'MobiCloud Technologies', text: '' },
    { period: 'Aug 2024 – Feb 2025', role: 'Software Development Intern', company: 'Collin IT Solutions', text: '' },
  ];
  learning = ['Microservices and Kafka (through KuberSim)', 'AWS and DevOps'];
}

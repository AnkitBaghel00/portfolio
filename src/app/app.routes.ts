import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Ankit | Java Backend Developer',
    loadComponent: () => import('./pages/home/home').then(m => m.Home) },
  { path: 'projects', title: 'Projects | Ankit',
    loadComponent: () => import('./pages/projects/projects').then(m => m.Projects) },
  { path: 'projects/:slug', title: 'Project | Ankit',
    loadComponent: () => import('./pages/project-details/project-details').then(m => m.ProjectDetails) },
  { path: 'blog', title: 'Blog | Ankit',
    loadComponent: () => import('./pages/blog-list/blog-list').then(m => m.BlogList) },
  { path: 'blog/:slug', title: 'Blog | Ankit',
    loadComponent: () => import('./pages/blog-post/blog-post').then(m => m.BlogPost) },
  { path: 'about', title: 'About | Ankit',
    loadComponent: () => import('./pages/about/about').then(m => m.About) },
  { path: '**', redirectTo: '' },
];
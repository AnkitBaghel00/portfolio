import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './data/projects';

export const serverRoutes: ServerRoute[] = [
{ path: 'projects/:slug', renderMode: RenderMode.Client },
{ path: 'blog/:slug', renderMode: RenderMode.Client },
{ path: '**', renderMode: RenderMode.Prerender },
{ path: 'projects/:slug', renderMode: RenderMode.Prerender,
  getPrerenderParams: async () => PROJECTS.map(p => ({ slug: p.slug })) },
];

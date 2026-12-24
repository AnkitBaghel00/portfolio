import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
{ path: 'projects/:slug', renderMode: RenderMode.Client },
{ path: 'blog/:slug', renderMode: RenderMode.Client },
{ path: '**', renderMode: RenderMode.Prerender },
];

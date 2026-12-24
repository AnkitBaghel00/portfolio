import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  open = signal(false);

  links = [
    {label: 'Home', path: '/'},
    {label: 'Projects', path: '/projects'},
    {label: 'Blog', path: '/blog'},
    {label: 'About', path: '/about'},
    {label: 'Contact', path: '/contact'},
  ];
}

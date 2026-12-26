import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Blog } from '../../data/blogs';

@Component({
  imports: [RouterLink],
  selector: 'app-blog-card',
  styleUrl: './blog-card.css',
  templateUrl: './blog-card.html',
})
export class BlogCard {
    blog = input.required<Blog>();

}

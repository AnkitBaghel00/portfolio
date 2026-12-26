import { Component } from '@angular/core';
import { BlogCard } from '../../../shared/blog-card/blog-card';
import { BLOGS } from '../../../data/blogs';

@Component({
  imports: [BlogCard],
  selector: 'app-latest-blogs',
  styleUrl: './latest-blogs.css',
  templateUrl: './latest-blogs.html',
})
export class LatestBlogs {
blogs = BLOGS;
}

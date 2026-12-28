import { Component, computed, signal } from '@angular/core';
import { BLOGS } from '../../data/blogs';
import { BlogCard } from '../../shared/blog-card/blog-card';

@Component({
  imports: [BlogCard],
  selector: 'app-blog-list',
  styleUrl: './blog-list.css',
  templateUrl: './blog-list.html',
})
export class BlogList {
   tags = ['All', ...new Set(BLOGS.map(b => b.tag))];
  tag = signal('All');
  query = signal('');

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return BLOGS.filter(b =>
      (this.tag() === 'All' || b.tag === this.tag()) &&
      b.title.toLowerCase().includes(q));
  });
}

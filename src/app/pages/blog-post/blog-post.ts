import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';


@Component({
  imports: [RouterLink, MarkdownComponent],
  selector: 'app-blog-post',
  styleUrl: './blog-post.css',
  templateUrl: './blog-post.html',
})
export class BlogPost {
    slug = input.required<string>();

}

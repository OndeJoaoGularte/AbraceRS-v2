import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Post } from '../../../../core/services/posts/posts';

@Component({
  selector: 'app-blog-featured',
  imports: [RouterModule, DatePipe],
  templateUrl: './blog-featured.html',
  styleUrl: './blog-featured.scss',
})
export class BlogFeaturedComponent {
  post = input<Post | null>(null);
  isLoading = input<boolean>(true);
}

import { Component, input, output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Post } from '../../../../core/services/posts/posts';

@Component({
  selector: 'app-posts',
  imports: [RouterModule, DatePipe],
  templateUrl: './posts.html',
  styleUrl: './posts.scss',
})
export class PostsComponent {
  isLoading = input<boolean>(true);
  posts = input<Post[]>([]);
  allLoaded = input<boolean>(false);

  onLoadMore = output<void>();

  loadMore(): void {
    this.onLoadMore.emit();
  }
}

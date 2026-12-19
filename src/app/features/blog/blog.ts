import { Component, inject, OnInit, PendingTasks, signal } from '@angular/core';
import { BlogFeaturedComponent } from './components/blog-featured/blog-featured';
import { BlogPostsComponent } from './components/blog-posts/blog-posts';
import { Post, PostsService } from '../../core/services/posts/posts';
import { AuthService } from '../../core/services/auth/auth';

@Component({
  selector: 'app-blog',
  imports: [BlogFeaturedComponent, BlogPostsComponent],
  templateUrl: './blog.html',
  styleUrl: './blog.scss',
})
export class BlogComponent implements OnInit {
  private postsService = inject(PostsService);
  private authService = inject(AuthService);
  private pendingTasks = inject(PendingTasks);

  featuredPost = signal<Post | null>(null);
  isLoading = signal<boolean>(true);

  async ngOnInit(): Promise<void> {
    const clearPendingTask = this.pendingTasks.add();

    try {
      await this.authService.whenReady();
      const isUserAdmin = this.authService.isLoggedIn();

      const { data } = await this.postsService.getPaginatedPosts(0, 1, isUserAdmin);

      if (data.length > 0) {
        this.featuredPost.set(data[0]);
      }
    } finally {
      this.isLoading.set(false);
      clearPendingTask();
    }
  }
}
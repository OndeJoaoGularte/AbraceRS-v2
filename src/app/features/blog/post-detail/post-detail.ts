import { DOCUMENT, isPlatformServer, CommonModule, Location } from '@angular/common';
import {
  Component,
  inject,
  makeStateKey,
  OnInit,
  PendingTasks,
  PLATFORM_ID,
  SecurityContext,
  signal,
  TransferState,
} from '@angular/core';
import { DomSanitizer, Meta, SafeHtml, Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Post, PostsService } from '../../../core/services/posts/posts';
import { AuthService } from '../../../core/services/auth/auth';
import { sanitizeQuillHtml } from '../../../core/utils/sanitize-quill-html';
import { CustomGalleryComponent } from '../../../shared/components/custom-gallery/custom-gallery';

@Component({
  selector: 'app-post-detail',
  imports: [CommonModule, CustomGalleryComponent],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.scss',
})
export class PostDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private postsService = inject(PostsService);
  private authService = inject(AuthService);
  private location = inject(Location);
  private transferState = inject(TransferState);
  private platformId = inject(PLATFORM_ID);
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private sanitizer = inject(DomSanitizer);
  private document = inject(DOCUMENT);
  private pendingTasks = inject(PendingTasks);

  post = signal<Post | null>(null);
  isLoading = signal<boolean>(true);
  htmlContent = signal<SafeHtml | string>('');

  async ngOnInit(): Promise<void> {
    const clearPendingTask = this.pendingTasks.add();

    try {
      await this.loadPost();
    } finally {
      this.isLoading.set(false);
      clearPendingTask();
    }
  }

  private async loadPost(): Promise<void> {
    const idParam = this.route.snapshot.paramMap.get('id');
    const numericId = idParam ? Number(idParam) : NaN;

    if (!Number.isNaN(numericId)) {
      const stateKey = makeStateKey<Post>(`post-detail-${numericId}`);
      let fetchedPost: Post | null = null;

      if (this.transferState.hasKey(stateKey)) {
        fetchedPost = this.transferState.get(stateKey, null);
        this.transferState.remove(stateKey);
      } else {
        if (!isPlatformServer(this.platformId)) {
          await this.authService.whenReady();
        }
        fetchedPost = await this.postsService.getPostById(
          numericId,
          this.authService.isLoggedIn(),
        );
        if (fetchedPost && isPlatformServer(this.platformId)) {
          this.transferState.set(stateKey, fetchedPost);
        }
      }

      if (fetchedPost) {
        this.post.set(fetchedPost);
        this.updateSeoTags(fetchedPost);

        if (fetchedPost.content) {
          this.htmlContent.set(this.toSafeHtml(fetchedPost.content));
        }
      }
    }
  }

  private toSafeHtml(content: string): SafeHtml | string {
    const normalized = content.replace(/&nbsp;/g, ' ');
    const windowRef = this.document.defaultView;

    const cleanHtml =
      sanitizeQuillHtml(normalized, windowRef) ||
      (this.sanitizer.sanitize(SecurityContext.HTML, normalized) ?? '');

    return cleanHtml ? this.sanitizer.bypassSecurityTrustHtml(cleanHtml) : '';
  }

  private updateSeoTags(post: Post): void {
    const pageTitle = `${post.title} | Instituto Abrace RS`;
    this.titleService.setTitle(pageTitle);
    this.metaService.updateTag({ name: 'description', content: post.summary || '' });
    this.metaService.updateTag({ property: 'og:title', content: pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: post.summary || '' });
    this.metaService.updateTag({ property: 'og:type', content: 'article' });
    if (post.image_url) {
      this.metaService.updateTag({ property: 'og:image', content: post.image_url });
    }
  }

  goBack(): void {
    this.location.back();
  }
}

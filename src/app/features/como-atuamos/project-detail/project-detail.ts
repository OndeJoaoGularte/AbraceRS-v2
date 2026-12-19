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
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Project, ProjectsService } from '../../../core/services/projects/projects';
import { AuthService } from '../../../core/services/auth/auth';
import { sanitizeQuillHtml } from '../../../core/utils/sanitize-quill-html';
import { CustomGalleryComponent } from '../../../shared/components/custom-gallery/custom-gallery';

@Component({
  selector: 'app-project-detail',
  imports: [CommonModule, CustomGalleryComponent, RouterLink],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private projectsService = inject(ProjectsService);
  private authService = inject(AuthService);
  private location = inject(Location);
  private transferState = inject(TransferState);
  private platformId = inject(PLATFORM_ID);
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private sanitizer = inject(DomSanitizer);
  private document = inject(DOCUMENT);
  private pendingTasks = inject(PendingTasks);

  project = signal<Project | null>(null);
  isLoading = signal<boolean>(true);
  htmlContent = signal<SafeHtml | string>('');

  async ngOnInit(): Promise<void> {
    const clearPendingTask = this.pendingTasks.add();

    try {
      await this.loadProject();
    } finally {
      this.isLoading.set(false);
      clearPendingTask();
    }
  }

  private async loadProject(): Promise<void> {
    const idParam = this.route.snapshot.paramMap.get('id');
    const numericId = idParam ? Number(idParam) : NaN;

    if (!Number.isNaN(numericId)) {
      const stateKey = makeStateKey<Project>(`project-detail-${numericId}`);
      let fetchedProject: Project | null = null;

      if (this.transferState.hasKey(stateKey)) {
        fetchedProject = this.transferState.get(stateKey, null);
        this.transferState.remove(stateKey);
      } else {
        if (!isPlatformServer(this.platformId)) {
          await this.authService.whenReady();
        }
        fetchedProject = await this.projectsService.getProjectById(
          numericId,
          this.authService.isLoggedIn(),
        );
        if (fetchedProject && isPlatformServer(this.platformId)) {
          this.transferState.set(stateKey, fetchedProject);
        }
      }

      if (fetchedProject) {
        this.project.set(fetchedProject);
        this.updateSeoTags(fetchedProject);

        if (fetchedProject.content) {
          this.htmlContent.set(this.toSafeHtml(fetchedProject.content));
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

  private updateSeoTags(project: Project): void {
    const pageTitle = `${project.name} | Instituto Abrace RS`;
    this.titleService.setTitle(pageTitle);
    this.metaService.updateTag({ name: 'description', content: project.description || '' });
    this.metaService.updateTag({ property: 'og:title', content: pageTitle });
    this.metaService.updateTag({ property: 'og:description', content: project.description || '' });
    this.metaService.updateTag({ property: 'og:type', content: 'article' });
    if (project.image_url) {
      this.metaService.updateTag({ property: 'og:image', content: project.image_url });
    }
  }

  goBack(): void {
    this.location.back();
  }
}

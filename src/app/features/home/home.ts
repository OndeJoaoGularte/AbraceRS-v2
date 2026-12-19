import { Component, OnInit, PendingTasks, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Project, ProjectsService } from '../../core/services/projects/projects';
import { Post, PostsService } from '../../core/services/posts/posts';
import { Supporter, SupportersService } from '../../core/services/supporters/supporters';
import { Highlight, HighlightsService } from '../../core/services/highlights/highlights';
import { AuthService } from '../../core/services/auth/auth';

import { HeroComponent } from './components/hero/hero';
import { HighlightsComponent } from './components/highlights/highlights';
import { AboutComponent } from './components/about/about';
import { ProjectsComponent } from './components/projects/projects';
import { AssociateComponent } from './components/associate/associate';
import { SupportersComponent } from './components/supporters/supporters';
import { DonateComponent } from './components/donate/donate';
import { PostsComponent } from './components/posts/posts';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    RouterModule,
    HeroComponent,
    HighlightsComponent,
    AboutComponent,
    ProjectsComponent,
    AssociateComponent,
    SupportersComponent,
    DonateComponent,
    PostsComponent,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit {
  private projectsService = inject(ProjectsService);
  private postsService = inject(PostsService);
  private supportersService = inject(SupportersService);
  private highlightsService = inject(HighlightsService);
  private authService = inject(AuthService);
  private pendingTasks = inject(PendingTasks);

  masterSupporters = signal<Supporter[]>([]);
  standardSupporters = signal<Supporter[]>([]);
  activeHighlights = signal<Highlight[]>([]);

  isLoading = signal<boolean>(true);
  featuredProject = signal<Project | null>(null);
  secondaryProjects = signal<Project[]>([]);

  latestPosts = signal<Post[]>([]);
  allPostsLoaded = signal<boolean>(false);
  private currentPage = 0;
  private postsPerPage = 3;
  private totalPosts = 0;

  ngOnInit(): void {
    this.loadInitialData();
  }

  async loadInitialData(): Promise<void> {
    const clearPendingTask = this.pendingTasks.add();
    this.isLoading.set(true);

    try {
      const [projects, supporters, highlights] = await Promise.all([
        this.projectsService.getLatestProjects(3),
        this.supportersService.getActiveSupporters(),
        this.highlightsService.getActiveHighlights(),
        this.loadMorePosts(),
      ]);

      if (projects && projects.length > 0) {
        this.featuredProject.set(projects[0]);
        this.secondaryProjects.set(projects.slice(1));
      }

      this.masterSupporters.set(supporters.filter((s) => s.tier === 'master'));
      this.standardSupporters.set(supporters.filter((s) => s.tier === 'standard'));
      this.activeHighlights.set(highlights);
    } finally {
      this.isLoading.set(false);
      clearPendingTask();
    }
  }

  async loadMorePosts(): Promise<void> {
    await this.authService.whenReady();
    const isUserAdmin = this.authService.isLoggedIn();
    const { data, count } = await this.postsService.getPaginatedPosts(
      this.currentPage,
      this.postsPerPage,
      isUserAdmin,
    );

    this.latestPosts.update((posts) => [...posts, ...data]);
    this.totalPosts = count;
    this.currentPage++;

    if (this.latestPosts().length >= this.totalPosts) {
      this.allPostsLoaded.set(true);
    }
  }
}

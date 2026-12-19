import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/admin/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'quem-somos',
    loadComponent: () =>
      import('./features/quem-somos/quem-somos').then((m) => m.QuemSomosComponent),
  },
  {
    path: 'como-atuamos',
    loadComponent: () =>
      import('./features/como-atuamos/como-atuamos').then((m) => m.ComoAtuamosComponent),
  },
  {
    path: 'project/:id',
    loadComponent: () =>
      import('./features/como-atuamos/project-detail/project-detail').then(
        (m) => m.ProjectDetailComponent,
      ),
  },
  {
    path: 'blog',
    loadComponent: () =>
      import('./features/blog/blog').then((m) => m.BlogComponent),
  },
  {
    path: 'post/:id',
    loadComponent: () =>
      import('./features/blog/post-detail/post-detail').then((m) => m.PostDetailComponent),
  },
  {
    path: 'junte-se',
    loadComponent: () =>
      import('./features/junte-se/junte-se').then((m) => m.JunteSeComponent),
  },

  {
    path: 'admin/project/new',
    loadComponent: () =>
      import('./features/admin/pages/proj-form/proj-form').then((m) => m.ProjFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'admin/project/edit/:id',
    loadComponent: () =>
      import('./features/admin/pages/proj-form/proj-form').then((m) => m.ProjFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'admin/post/new',
    loadComponent: () =>
      import('./features/admin/pages/post-form/post-form').then((m) => m.PostFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'admin/post/edit/:id',
    loadComponent: () =>
      import('./features/admin/pages/post-form/post-form').then((m) => m.PostFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'admin/supporters',
    loadComponent: () =>
      import('./features/admin/pages/supporters-list/supporters-list').then(
        (m) => m.SupportersListComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'admin/supporter/new',
    loadComponent: () =>
      import('./features/admin/pages/supporter-form/supporter-form').then(
        (m) => m.SupporterFormComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'admin/supporter/edit/:id',
    loadComponent: () =>
      import('./features/admin/pages/supporter-form/supporter-form').then(
        (m) => m.SupporterFormComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'admin/team',
    loadComponent: () =>
      import('./features/admin/pages/team-list/team-list').then((m) => m.TeamListComponent),
    canActivate: [authGuard],
  },
  {
    path: 'admin/team/new',
    loadComponent: () =>
      import('./features/admin/pages/team-form/team-form').then((m) => m.TeamFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'admin/team/edit/:id',
    loadComponent: () =>
      import('./features/admin/pages/team-form/team-form').then((m) => m.TeamFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'admin/highlights',
    loadComponent: () =>
      import('./features/admin/pages/highlights-list/highlights-list').then(
        (m) => m.HighlightsListComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'admin/highlight/new',
    loadComponent: () =>
      import('./features/admin/pages/highlight-form/highlight-form').then(
        (m) => m.HighlightFormComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'admin/highlight/edit/:id',
    loadComponent: () =>
      import('./features/admin/pages/highlight-form/highlight-form').then(
        (m) => m.HighlightFormComponent,
      ),
    canActivate: [authGuard],
  },

  { path: '**', redirectTo: 'home' },
];

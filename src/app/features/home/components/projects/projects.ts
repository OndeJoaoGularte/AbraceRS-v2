import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Project } from '../../../../core/services/projects/projects';

@Component({
  selector: 'app-projects',
  imports: [RouterModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class ProjectsComponent {
  isLoading = input<boolean>(true);
  featured = input<Project | null>(null);
  secondary = input<Project[]>([]);
}

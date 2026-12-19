import { Component, inject, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../../core/services/auth/auth';
import { Supporter } from '../../../../core/services/supporters/supporters';

@Component({
  selector: 'app-supporters',
  imports: [RouterModule],
  templateUrl: './supporters.html',
  styleUrl: './supporters.scss',
})
export class SupportersComponent {
  authService = inject(AuthService);

  isLoading = input<boolean>(true);
  masters = input<Supporter[]>([]);
  standards = input<Supporter[]>([]);
}

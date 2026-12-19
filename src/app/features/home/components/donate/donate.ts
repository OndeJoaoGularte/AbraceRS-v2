import { isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID, signal } from '@angular/core';

@Component({
  selector: 'app-donate',
  imports: [],
  templateUrl: './donate.html',
  styleUrl: './donate.scss',
})
export class DonateComponent {
  private platformId = inject(PLATFORM_ID);

  readonly pixKey = 'doeparaobrace@gmail.com';
  copied = signal(false);

  async copyPixKey(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;

    try {
      await navigator.clipboard.writeText(this.pixKey);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = this.pixKey;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    }
  }
}

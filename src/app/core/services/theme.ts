
import {
  Injectable,
  PLATFORM_ID,
  inject,
  signal,
  effect,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);

  private readonly darkMode = signal(false);

  readonly isDark = this.darkMode.asReadonly();

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem('nova-theme');
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)',
      ).matches;

      this.darkMode.set(
        savedTheme ? savedTheme === 'dark' : prefersDark,
      );
    }

    effect(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const dark = this.darkMode();
      const root = document.documentElement;

      root.classList.toggle('dark', dark);
    });
  }

  toggleTheme(): void {
    this.darkMode.update((current) => !current);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(
        'nova-theme',
        this.darkMode() ? 'dark' : 'light',
      );
    }
  }
}

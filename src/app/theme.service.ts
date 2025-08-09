import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document: Document;
  theme = signal<'light' | 'dark'>('light');

  constructor(@Inject(DOCUMENT) document: Document) {
    this.document = document;
    this.document.body.classList.add('light');
  }

  toggleTheme(): void {
    this.theme.update(currentTheme => {
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      this.document.body.classList.remove(currentTheme);
      this.document.body.classList.add(newTheme);
      return newTheme;
    });
  }
}
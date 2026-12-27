import { Injectable, computed, signal } from '@angular/core';
import { Lang, LocalizedText } from '../models/portfolio.models';
import { UI_STRINGS } from '../data/ui-strings.data';

const STORAGE_KEY = 'fiturra-lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(this.readInitialLang());
  readonly ui = computed(() => UI_STRINGS[this.lang()]);

  constructor() {
    this.applyHtmlLang(this.lang());
  }

  toggle(): void {
    const next: Lang = this.lang() === 'es' ? 'en' : 'es';
    this.lang.set(next);
    this.applyHtmlLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }

  t(text: LocalizedText): string {
    return text[this.lang()];
  }

  private readInitialLang(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'es' || saved === 'en') {
        return saved;
      }
    } catch {
      // Default to Spanish
    }
    return 'es';
  }

  private applyHtmlLang(lang: Lang): void {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', lang);
    }
  }
}
